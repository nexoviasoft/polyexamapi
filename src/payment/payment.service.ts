import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus, PaymentProvider } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam, ExamStatus } from '../entities/exam.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam, StudentExamStatus } from '../entities/student-exam.entity.js';
import { RequestPaymentDto } from './dto/request-payment.dto.js';
import { RejectPaymentDto } from './dto/reject-payment.dto.js';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>,
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(Exam)
    private examRepository: Repository<Exam>,
    @InjectRepository(Subject)
    private subjectRepository: Repository<Subject>,
    @InjectRepository(ModelTest)
    private modelTestRepository: Repository<ModelTest>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(StudentExam)
    private studentExamRepository: Repository<StudentExam>,
  ) {}

  private calculateDiscountedAmount(fullPrice: number, selectedCount: number, totalCount: number) {
    if (!totalCount || selectedCount >= totalCount) return fullPrice;
    const proportional = Math.floor((fullPrice * selectedCount) / totalCount);
    return Math.floor(proportional * 0.9); // 10% discount for custom-selected bundle
  }

  private calculateExamSelectionTotal(exams: Exam[]) {
    const payable = exams.filter((e) => !e.isFree && Number(e.price || 0) > 0);
    if (payable.length === 0) return 0;
    return payable.reduce((sum, e) => sum + Number(e.price || 0), 0);
  }

  async requestPayment(dto: RequestPaymentDto, userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    let exam: Exam | null = null;
    let subject: Subject | null = null;
    let modelTest: ModelTest | null = null;
    let teacher: Teacher | null = null;
    let selectedExamIds = dto.selectedExamIds || [];
    let totalAmount = 0;

    if (dto.subjectId) {
      subject = await this.subjectRepository.findOne({
        where: { id: dto.subjectId },
        relations: ['teacher', 'exams'],
      });
      if (!subject) throw new NotFoundException('Subject not found');

      const publishedExams = (subject.exams || []).filter((e) => e.status === ExamStatus.PUBLISHED);
      if (!publishedExams.length) throw new BadRequestException('No published exams in this subject');

      if (subject.isFree || subject.price <= 0) {
        throw new BadRequestException('This subject is free, no payment needed');
      }

      if (selectedExamIds.length > 0) {
        const validIds = new Set(publishedExams.map((e) => e.id));
        const allSelectedValid = selectedExamIds.every((id) => validIds.has(id));
        if (!allSelectedValid) {
          throw new BadRequestException('Selected exams must belong to the selected subject');
        }
        const selectedExams = publishedExams.filter((e) => selectedExamIds.includes(e.id));
        totalAmount = this.calculateExamSelectionTotal(selectedExams);
        if (totalAmount <= 0) {
          throw new BadRequestException('Selected exams are free, no payment needed');
        }
      } else {
        totalAmount = subject.price;
      }
      teacher = subject.teacher;
    } else if (dto.modelTestId) {
      modelTest = await this.modelTestRepository.findOne({
        where: { id: dto.modelTestId },
        relations: ['teacher', 'exams'],
      });
      if (!modelTest) throw new NotFoundException('Model test not found');

      const publishedExams = (modelTest.exams || []).filter((e) => e.status === ExamStatus.PUBLISHED);
      if (!publishedExams.length) throw new BadRequestException('No published exams in this model test');
      if (modelTest.isFree || modelTest.price <= 0) {
        throw new BadRequestException('This model test is free, no payment needed');
      }

      if (selectedExamIds.length > 0) {
        const validIds = new Set(publishedExams.map((e) => e.id));
        const allSelectedValid = selectedExamIds.every((id) => validIds.has(id));
        if (!allSelectedValid) {
          throw new BadRequestException('Selected exams must belong to the selected model test');
        }
        const selectedExams = publishedExams.filter((e) => selectedExamIds.includes(e.id));
        totalAmount = this.calculateExamSelectionTotal(selectedExams);
        if (totalAmount <= 0) {
          throw new BadRequestException('Selected exams are free, no payment needed');
        }
      } else {
        totalAmount = modelTest.price;
      }
      teacher = modelTest.teacher;
    } else if (dto.examId) {
      exam = await this.examRepository.findOne({
        where: { id: dto.examId },
        relations: ['teacher', 'subject', 'modelTest'],
      });
      if (!exam) throw new NotFoundException('Exam not found');
      if (exam.status !== ExamStatus.PUBLISHED) {
        throw new BadRequestException('This exam is not published');
      }
      if (exam.isFree || Number(exam.price || 0) <= 0) {
        throw new BadRequestException('This exam is free, no payment needed');
      }

      if (exam.subject) {
        const subjectWithExams = await this.subjectRepository.findOne({
          where: { id: exam.subject.id },
          relations: ['exams', 'teacher'],
        });
        if (!subjectWithExams || subjectWithExams.isFree || subjectWithExams.price <= 0) {
          throw new BadRequestException('Parent subject is free or invalid for pricing');
        }
        totalAmount = Number(exam.price || 0);
        selectedExamIds = [exam.id];
        subject = subjectWithExams;
        teacher = subjectWithExams.teacher;
      } else if (exam.modelTest) {
        const modelTestWithExams = await this.modelTestRepository.findOne({
          where: { id: exam.modelTest.id },
          relations: ['exams', 'teacher'],
        });
        if (!modelTestWithExams || modelTestWithExams.isFree || modelTestWithExams.price <= 0) {
          throw new BadRequestException('Parent model test is free or invalid for pricing');
        }
        totalAmount = Number(exam.price || 0);
        selectedExamIds = [exam.id];
        modelTest = modelTestWithExams;
        teacher = modelTestWithExams.teacher;
      } else {
        throw new BadRequestException('Exam must belong to a subject or model test');
      }
    } else {
      throw new BadRequestException('subjectId, modelTestId or examId is required');
    }

    if (!teacher) {
      throw new BadRequestException('Teacher resolution failed for this purchase');
    }

    const existingPayment = await this.paymentRepository.findOne({
      where: { transactionId: dto.transactionId },
    });

    if (existingPayment) {
      throw new ConflictException('Transaction ID already used');
    }

    const pendingPayment = await this.paymentRepository.findOne({
      where: {
        student: { id: student.id },
        subject: subject ? { id: subject.id } : undefined,
        modelTest: modelTest ? { id: modelTest.id } : undefined,
        exam: exam ? { id: exam.id } : undefined,
        status: PaymentStatus.PENDING,
      },
    });

    if (pendingPayment) {
      throw new ConflictException('You already have a pending payment for this purchase');
    }

    const successfulPayment = await this.paymentRepository.findOne({
      where: {
        student: { id: student.id },
        subject: subject ? { id: subject.id } : undefined,
        modelTest: modelTest ? { id: modelTest.id } : undefined,
        exam: exam ? { id: exam.id } : undefined,
        status: PaymentStatus.SUCCESS,
      },
    });

    if (successfulPayment) {
      throw new ConflictException('You have already paid for this purchase');
    }

    const pendingCount = await this.paymentRepository.count({
      where: { senderNumber: dto.senderNumber, status: PaymentStatus.PENDING },
    });

    if (pendingCount >= 3) {
      throw new BadRequestException('Too many pending payments from this number');
    }

    const teacherAmount = Math.floor(totalAmount * 0.7);
    const platformAmount = totalAmount - teacherAmount;

    const payment = this.paymentRepository.create({
      student,
      exam: exam ?? undefined,
      subject: subject ?? undefined,
      modelTest: modelTest ?? undefined,
      teacher,
      method: dto.method,
      transactionId: dto.transactionId,
      senderNumber: dto.senderNumber,
      totalAmount,
      teacherAmount,
      platformAmount,
      selectedExamIds: selectedExamIds.length > 0 ? selectedExamIds : undefined,
      status: PaymentStatus.PENDING,
      provider: PaymentProvider.MANUAL,
    });

    await this.paymentRepository.save(payment);

    return {
      message: 'Payment request submitted. Wait for admin approval.',
      paymentId: payment.id,
      status: 'pending',
      amount: totalAmount,
      amountInTaka: totalAmount / 100,
      method: dto.method,
    };
  }

  async approvePayment(paymentId: string, adminUserId: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
      relations: [
        'student',
        'student.user',
        'exam',
        'exam.examQuestions',
        'exam.examQuestions.question',
        'subject',
        'modelTest',
        'teacher',
      ],
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.status !== PaymentStatus.PENDING) {
      throw new BadRequestException('Payment already processed');
    }

    payment.status = PaymentStatus.SUCCESS;
    payment.approvedBy = adminUserId;
    payment.approvedAt = new Date();

    await this.paymentRepository.save(payment);

    const teacher = payment.teacher;
    // ensure totalEarnings is treated as a number
    teacher.totalEarnings = Number(teacher.totalEarnings) + Number(payment.teacherAmount);
    await this.teacherRepository.save(teacher);

    if (payment.exam) {
      let studentExam = await this.studentExamRepository.findOne({
        where: { student: { id: payment.student.id }, exam: { id: payment.exam.id } },
      });

      if (!studentExam) {
        studentExam = this.studentExamRepository.create({
          student: payment.student,
          exam: payment.exam,
          isPaid: true,
          totalQuestions: payment.exam.examQuestions?.length || 0,
          status: StudentExamStatus.IN_PROGRESS,
        });
        await this.studentExamRepository.save(studentExam);
      } else {
        studentExam.isPaid = true;
        await this.studentExamRepository.save(studentExam);
      }
    }

    return {
      message: 'Payment approved. Student can now access the exam.',
      paymentId: payment.id,
      studentName: payment.student.user.name,
      examTitle: payment.exam?.title || null,
      subjectName: payment.subject?.name || null,
      modelTestName: payment.modelTest?.name || null,
      teacherEarned: payment.teacherAmount / 100,
      platformEarned: payment.platformAmount / 100,
    };
  }

  async rejectPayment(paymentId: string, dto: RejectPaymentDto, adminUserId: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.status !== PaymentStatus.PENDING) {
      throw new BadRequestException('Payment already processed');
    }

    payment.status = PaymentStatus.FAILED;
    payment.rejectionReason = dto.rejectionReason;
    payment.approvedBy = adminUserId;
    payment.approvedAt = new Date();

    await this.paymentRepository.save(payment);

    return {
      message: 'Payment rejected.',
      paymentId: payment.id,
      reason: dto.rejectionReason,
    };
  }

  async getPendingPayments() {
    const payments = await this.paymentRepository.find({
      where: { status: PaymentStatus.PENDING },
      relations: ['student', 'student.user', 'exam', 'exam.teacher', 'exam.teacher.user', 'subject', 'modelTest', 'teacher', 'teacher.user'],
      order: { createdAt: 'ASC' },
    });

    return payments.map((payment) => ({
      paymentId: payment.id,
      studentName: payment.student.user.name,
      studentEmail: payment.student.user.email,
      examTitle: payment.exam?.title || null,
      subjectName: payment.subject?.name || null,
      modelTestName: payment.modelTest?.name || null,
      teacherName: payment.teacher?.user?.name || null,
      method: payment.method,
      transactionId: payment.transactionId,
      senderNumber: payment.senderNumber,
      totalAmount: payment.totalAmount,
      amountInTaka: payment.totalAmount / 100,
      status: payment.status,
      createdAt: payment.createdAt,
    }));
  }

  async getAllPayments(filters: { status?: PaymentStatus; method?: string; examId?: string }) {
    const where: any = {};
    if (filters.status) where.status = filters.status;
    if (filters.method) where.method = filters.method;
    if (filters.examId) where.exam = { id: filters.examId };

    const [items, total] = await this.paymentRepository.findAndCount({
      where,
      relations: ['student', 'student.user', 'exam', 'subject', 'modelTest', 'teacher', 'teacher.user'],
      order: { createdAt: 'DESC' },
    });

    return { items, total };
  }

  async getTeacherEarnings(userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    const payments = await this.paymentRepository.find({
      where: { teacher: { id: teacher.id }, status: PaymentStatus.SUCCESS },
      relations: ['exam', 'subject', 'modelTest', 'student', 'student.user'],
      order: { approvedAt: 'DESC' },
    });

    return {
      totalEarningsInPaisa: Number(teacher.totalEarnings),
      totalEarningsInTaka: Number(teacher.totalEarnings) / 100,
      paymentHistory: payments.map((payment) => ({
        paymentId: payment.id,
        examTitle: payment.exam?.title || payment.subject?.name || payment.modelTest?.name || 'Bundle Purchase',
        studentName: payment.student.user.name,
        teacherAmount: payment.teacherAmount,
        amountInTaka: payment.teacherAmount / 100,
        method: payment.method,
        approvedAt: payment.approvedAt,
      })),
    };
  }

  async getPlatformRevenue() {
    const { totalrevenue, totaltransactions, successcount, pendingcount, failedcount } = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('SUM(payment.platformAmount)', 'totalrevenue')
      .addSelect('COUNT(*)', 'totaltransactions')
      .addSelect('COUNT(CASE WHEN payment.status = :success THEN 1 END)', 'successcount')
      .addSelect('COUNT(CASE WHEN payment.status = :pending THEN 1 END)', 'pendingcount')
      .addSelect('COUNT(CASE WHEN payment.status = :failed THEN 1 END)', 'failedcount')
      .setParameters({
        success: PaymentStatus.SUCCESS,
        pending: PaymentStatus.PENDING,
        failed: PaymentStatus.FAILED,
      })
      .getRawOne();

    return {
      totalRevenueInPaisa: Number(totalrevenue || 0),
      totalRevenueInTaka: Number(totalrevenue || 0) / 100,
      totalTransactions: Number(totaltransactions || 0),
      successCount: Number(successcount || 0),
      pendingCount: Number(pendingcount || 0),
      failedCount: Number(failedcount || 0),
    };
  }

  async getMyPayments(userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return this.paymentRepository.find({
      where: { student: { id: student.id } },
      relations: ['exam', 'subject', 'modelTest', 'teacher', 'teacher.user'],
      order: { createdAt: 'DESC' },
    });
  }

  async getStudentStats(userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    const { purchasedSubjects } = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('COUNT(DISTINCT payment.subjectId)', 'purchasedSubjects')
      .where('payment.studentId = :studentId', { studentId: student.id })
      .andWhere('payment.subjectId IS NOT NULL')
      .andWhere('payment.status = :status', { status: PaymentStatus.SUCCESS })
      .getRawOne();

    const { purchasedExams } = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('COUNT(DISTINCT payment.examId)', 'purchasedExams')
      .where('payment.studentId = :studentId', { studentId: student.id })
      .andWhere('payment.examId IS NOT NULL')
      .andWhere('payment.status = :status', { status: PaymentStatus.SUCCESS })
      .getRawOne();

    return {
      purchasedSubjects: Number(purchasedSubjects || 0),
      purchasedExams: Number(purchasedExams || 0),
    };
  }
}
