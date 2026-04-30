import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus, PaymentProvider } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam, ExamStatus } from '../entities/exam.entity.js';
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
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(StudentExam)
    private studentExamRepository: Repository<StudentExam>,
  ) {}

  async requestPayment(dto: RequestPaymentDto, userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    const exam = await this.examRepository.findOne({
      where: { id: dto.examId },
      relations: ['teacher', 'teacher.user'],
    });

    if (!exam) {
      throw new NotFoundException('Exam not found');
    }

    if (exam.isFree) {
      throw new BadRequestException('This exam is free, no payment needed');
    }

    if (exam.status !== ExamStatus.PUBLISHED) {
      throw new BadRequestException('This exam is not published');
    }

    if (dto.amount !== exam.price) {
      throw new BadRequestException(`Amount mismatch. Required: ${exam.price} paisa (${exam.price / 100} taka)`);
    }

    const existingPayment = await this.paymentRepository.findOne({
      where: { transactionId: dto.transactionId },
    });

    if (existingPayment) {
      throw new ConflictException('Transaction ID already used');
    }

    const pendingPayment = await this.paymentRepository.findOne({
      where: { student: { id: student.id }, exam: { id: exam.id }, status: PaymentStatus.PENDING },
    });

    if (pendingPayment) {
      throw new ConflictException('You already have a pending payment for this exam');
    }

    const successfulPayment = await this.paymentRepository.findOne({
      where: { student: { id: student.id }, exam: { id: exam.id }, status: PaymentStatus.SUCCESS },
    });

    if (successfulPayment) {
      throw new ConflictException('You have already paid for this exam');
    }

    const pendingCount = await this.paymentRepository.count({
      where: { senderNumber: dto.senderNumber, status: PaymentStatus.PENDING },
    });

    if (pendingCount >= 3) {
      throw new BadRequestException('Too many pending payments from this number');
    }

    const teacherAmount = Math.floor(exam.price * 0.7);
    const platformAmount = exam.price - teacherAmount;

    const payment = this.paymentRepository.create({
      student,
      exam,
      teacher: exam.teacher,
      method: dto.method,
      transactionId: dto.transactionId,
      senderNumber: dto.senderNumber,
      totalAmount: exam.price,
      teacherAmount,
      platformAmount,
      status: PaymentStatus.PENDING,
      provider: PaymentProvider.MANUAL,
    });

    await this.paymentRepository.save(payment);

    return {
      message: 'Payment request submitted. Wait for admin approval.',
      paymentId: payment.id,
      status: 'pending',
      amount: exam.price,
      amountInTaka: exam.price / 100,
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

    return {
      message: 'Payment approved. Student can now access the exam.',
      paymentId: payment.id,
      studentName: payment.student.user.name,
      examTitle: payment.exam.title,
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
      relations: ['student', 'student.user', 'exam', 'exam.teacher', 'exam.teacher.user'],
      order: { createdAt: 'ASC' },
    });

    return payments.map((payment) => ({
      paymentId: payment.id,
      studentName: payment.student.user.name,
      studentEmail: payment.student.user.email,
      examTitle: payment.exam.title,
      teacherName: payment.exam.teacher.user.name,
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
      relations: ['student', 'student.user', 'exam', 'teacher', 'teacher.user'],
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
      relations: ['exam', 'student', 'student.user'],
      order: { approvedAt: 'DESC' },
    });

    return {
      totalEarningsInPaisa: Number(teacher.totalEarnings),
      totalEarningsInTaka: Number(teacher.totalEarnings) / 100,
      paymentHistory: payments.map((payment) => ({
        paymentId: payment.id,
        examTitle: payment.exam.title,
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
      relations: ['exam', 'teacher', 'teacher.user'],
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
