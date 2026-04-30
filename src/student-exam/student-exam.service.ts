import { Injectable, NotFoundException, BadRequestException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { StudentExam, StudentExamStatus } from '../entities/student-exam.entity.js';
import { StudentAnswer } from '../entities/student-answer.entity.js';
import { Payment, PaymentStatus } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam, ExamStatus } from '../entities/exam.entity.js';
import { Option } from '../entities/option.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { SubmitExamDto } from './dto/submit-exam.dto.js';

@Injectable()
export class StudentExamService {
  constructor(
    @InjectRepository(StudentExam)
    private readonly studentExamRepository: Repository<StudentExam>,
    @InjectRepository(StudentAnswer)
    private readonly studentAnswerRepository: Repository<StudentAnswer>,
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(Exam)
    private readonly examRepository: Repository<Exam>,
    @InjectRepository(Option)
    private readonly optionRepository: Repository<Option>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    private readonly dataSource: DataSource,
  ) {}

  async startExam(examId: string, userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!student) throw new NotFoundException('Student record not found');

    const exam = await this.examRepository.findOne({
      where: { id: examId },
      relations: ['teacher', 'teacher.user', 'subject'],
    });
    if (!exam) throw new NotFoundException('Exam not found');
    if (exam.status !== ExamStatus.PUBLISHED) throw new BadRequestException('Exam is not published');

    const inProgress = await this.studentExamRepository.findOne({
      where: { student: { id: student.id }, exam: { id: examId }, status: StudentExamStatus.IN_PROGRESS },
    });
    if (inProgress) throw new ConflictException('You already have this exam in progress');

    const completed = await this.studentExamRepository.findOne({
      where: { student: { id: student.id }, exam: { id: examId }, status: StudentExamStatus.COMPLETED },
    });
    if (completed) throw new ConflictException('You have already completed this exam');

    let isPaid = false;
    if (exam.isFree) {
      isPaid = true;
    } else if (exam.subject) {
      // Check if student bought the whole subject
      const subjectPayment = await this.paymentRepository.findOne({
        where: {
          student: { id: student.id },
          subject: { id: exam.subject.id },
          status: PaymentStatus.SUCCESS,
        },
      });
      if (subjectPayment) {
        isPaid = true;
      }
    }

    if (!isPaid) {
      // Check if student bought this specific exam
      const examPayment = await this.paymentRepository.findOne({
        where: {
          student: { id: student.id },
          exam: { id: exam.id },
          status: PaymentStatus.SUCCESS,
        },
      });
      if (examPayment) {
        isPaid = true;
      } else if (student.freeExamsRemaining > 0) {
        student.freeExamsRemaining -= 1;
        await this.studentRepository.save(student);
        isPaid = true;
      } else {
        throw new ForbiddenException('Payment required to start this exam');
      }
    }

    const studentExam = this.studentExamRepository.create({
      student,
      exam,
      isPaid,
      totalQuestions: exam.totalQuestions,
      status: StudentExamStatus.IN_PROGRESS,
    });

    const saved = await this.studentExamRepository.save(studentExam);

    return {
      studentExamId: saved.id,
      examTitle: exam.title,
      totalQuestions: exam.totalQuestions,
      startedAt: saved.startedAt,
    };
  }

  async submitExam(dto: SubmitExamDto, userId: string) {
    const student = await this.studentRepository.findOne({ where: { user: { id: userId } } });
    if (!student) throw new NotFoundException('Student not found');

    const studentExam = await this.studentExamRepository.findOne({
      where: { id: dto.studentExamId },
      relations: [
        'student',
        'student.user',
        'exam',
        'exam.examQuestions',
        'exam.examQuestions.question',
        'exam.examQuestions.question.options',
        'exam.teacher',
      ],
    });

    if (!studentExam) throw new NotFoundException('Student exam record not found');
    if (studentExam.student.user.id !== userId) throw new ForbiddenException('Access denied');
    if (studentExam.status === StudentExamStatus.COMPLETED) throw new BadRequestException('Exam already submitted');

    if (dto.answers.length !== studentExam.totalQuestions) {
      throw new BadRequestException('Answer count does not match question count');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const analyticsArray: { questionId: string; selectedOptionId: string; isCorrect: boolean }[] = [];
      let correctCount = 0;

      for (const ans of dto.answers) {
        const option = await this.optionRepository.findOne({
          where: { id: ans.selectedOptionId },
          relations: ['question'],
        });

        if (!option) throw new NotFoundException(`Option ${ans.selectedOptionId} not found`);
        if (option.question.id !== ans.questionId) {
          throw new BadRequestException(`Option ${ans.selectedOptionId} does not belong to question ${ans.questionId}`);
        }

        const isCorrect = option.isCorrect;
        if (isCorrect) correctCount++;

        const studentAnswer = this.studentAnswerRepository.create({
          studentExam,
          question: { id: ans.questionId },
          selectedOption: option,
          isCorrect,
        });
        await queryRunner.manager.save(studentAnswer);

        analyticsArray.push({
          questionId: ans.questionId,
          selectedOptionId: ans.selectedOptionId,
          isCorrect,
        });
      }

      studentExam.score = correctCount;
      studentExam.status = StudentExamStatus.COMPLETED;
      studentExam.completedAt = new Date();
      studentExam.timeTakenSeconds = dto.timeTakenSeconds;
      await queryRunner.manager.save(studentExam);

      // Process payment record if applicable
      if (studentExam.exam.price > 0) {
        const teacherAmount = Math.floor(studentExam.exam.price * 0.7);
        const platformAmount = studentExam.exam.price - teacherAmount;

        const payment = this.paymentRepository.create({
          student,
          exam: studentExam.exam,
          teacher: studentExam.exam.teacher,
          totalAmount: studentExam.exam.price,
          teacherAmount,
          platformAmount,
          status: PaymentStatus.SUCCESS,
        });
        await queryRunner.manager.save(payment);

        const teacher = await queryRunner.manager.findOne(Teacher, { where: { id: studentExam.exam.teacher.id } });
        if (teacher) {
          teacher.totalEarnings = Number(teacher.totalEarnings) + teacherAmount;
          await queryRunner.manager.save(teacher);
        }
      }

      await queryRunner.commitTransaction();

      return this.buildAnalyticsResponse(studentExam);
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async getMyExamHistory(userId: string) {
    const student = await this.studentRepository.findOne({ where: { user: { id: userId } } });
    if (!student) throw new NotFoundException('Student not found');

    const history = await this.studentExamRepository.find({
      where: { student: { id: student.id } },
      relations: ['exam', 'exam.teacher', 'exam.teacher.user'],
      order: { startedAt: 'DESC' },
    });

    return history.map((se) => ({
      studentExamId: se.id,
      examTitle: se.exam.title,
      teacherName: se.exam.teacher.user.name,
      score: se.score,
      totalQuestions: se.totalQuestions,
      percentageScore: Math.round((se.score / se.totalQuestions) * 100),
      status: se.status,
      isPaid: se.isPaid,
      startedAt: se.startedAt,
      completedAt: se.completedAt,
    }));
  }

  async getExamResult(studentExamId: string, userId: string) {
    const studentExam = await this.studentExamRepository.findOne({
      where: { id: studentExamId },
      relations: [
        'student',
        'student.user',
        'exam',
        'exam.examQuestions',
        'exam.examQuestions.question',
        'exam.examQuestions.question.options',
        'exam.teacher',
        'answers',
        'answers.question',
        'answers.selectedOption',
      ],
    });

    if (!studentExam) throw new NotFoundException('Exam record not found');
    if (studentExam.student.user.id !== userId) throw new ForbiddenException('Access denied');
    if (studentExam.status !== StudentExamStatus.COMPLETED) throw new BadRequestException('Exam not yet completed');

    return this.buildAnalyticsResponse(studentExam);
  }

  async getLeaderboard(examId: string) {
    const leaderboard = await this.studentExamRepository.find({
      where: { exam: { id: examId }, status: StudentExamStatus.COMPLETED },
      relations: ['student', 'student.user'],
      order: { score: 'DESC', timeTakenSeconds: 'ASC' },
      take: 100, // Limit leaderboard to top 100
    });

    return leaderboard.map((se, index) => ({
      rank: index + 1,
      studentName: se.student.user.name,
      score: se.score,
      timeTakenSeconds: se.timeTakenSeconds,
      completedAt: se.completedAt,
    }));
  }

  async getSubjectLeaderboard(subjectId: string) {
    const rawResult = await this.studentExamRepository
      .createQueryBuilder('se')
      .innerJoin('se.student', 'student')
      .innerJoin('student.user', 'user')
      .innerJoin('se.exam', 'exam')
      .where('exam.subject.id = :subjectId', { subjectId })
      .andWhere('se.status = :status', { status: StudentExamStatus.COMPLETED })
      .select('user.name', 'studentName')
      .addSelect('SUM(se.score)', 'totalScore')
      .addSelect('SUM(se.timeTakenSeconds)', 'totalTimeTaken')
      .groupBy('student.id')
      .addGroupBy('user.id')
      .orderBy('"totalScore"', 'DESC')
      .addOrderBy('"totalTimeTaken"', 'ASC')
      .limit(100)
      .getRawMany();

    return rawResult.map((row, index) => ({
      rank: index + 1,
      studentName: row.studentName,
      score: Number(row.totalScore),
      timeTakenSeconds: Number(row.totalTimeTaken),
    }));
  }

  async getModelTestLeaderboard(modelTestId: string) {
    const rawResult = await this.studentExamRepository
      .createQueryBuilder('se')
      .innerJoin('se.student', 'student')
      .innerJoin('student.user', 'user')
      .innerJoin('se.exam', 'exam')
      .where('exam.modelTest.id = :modelTestId', { modelTestId })
      .andWhere('se.status = :status', { status: StudentExamStatus.COMPLETED })
      .select('user.name', 'studentName')
      .addSelect('SUM(se.score)', 'totalScore')
      .addSelect('SUM(se.timeTakenSeconds)', 'totalTimeTaken')
      .groupBy('student.id')
      .addGroupBy('user.id')
      .orderBy('"totalScore"', 'DESC')
      .addOrderBy('"totalTimeTaken"', 'ASC')
      .limit(100)
      .getRawMany();

    return rawResult.map((row, index) => ({
      rank: index + 1,
      studentName: row.studentName,
      score: Number(row.totalScore),
      timeTakenSeconds: Number(row.totalTimeTaken),
    }));
  }

  async getSubjectAnalytics(subjectId: string, userId: string) {
    const student = await this.studentRepository.findOne({ where: { user: { id: userId } } });
    if (!student) throw new NotFoundException('Student not found');

    const exams = await this.studentExamRepository.find({
      where: {
        student: { id: student.id },
        exam: { subject: { id: subjectId } },
        status: StudentExamStatus.COMPLETED,
      },
      relations: ['exam'],
      order: { completedAt: 'ASC' },
    });

    return exams.map(se => ({
      examTitle: se.exam.title,
      score: se.score,
      totalQuestions: se.totalQuestions,
      percentageScore: Math.round((se.score / se.totalQuestions) * 100),
      completedAt: se.completedAt,
    }));
  }

  async getModelTestAnalytics(modelTestId: string, userId: string) {
    const student = await this.studentRepository.findOne({ where: { user: { id: userId } } });
    if (!student) throw new NotFoundException('Student not found');

    const exams = await this.studentExamRepository.find({
      where: {
        student: { id: student.id },
        exam: { modelTest: { id: modelTestId } },
        status: StudentExamStatus.COMPLETED,
      },
      relations: ['exam'],
      order: { completedAt: 'ASC' },
    });

    return exams.map(se => ({
      examTitle: se.exam.title,
      score: se.score,
      totalQuestions: se.totalQuestions,
      percentageScore: Math.round((se.score / se.totalQuestions) * 100),
      completedAt: se.completedAt,
    }));
  }

  private buildAnalyticsResponse(se: StudentExam) {
    const questionAnalytics = se.exam.examQuestions.map((eq) => {
      const answer = se.answers.find((a) => a.question.id === eq.question.id);
      const correctOption = eq.question.options.find((o) => o.isCorrect);

      return {
        questionId: eq.question.id,
        questionText: eq.question.text,
        selectedOptionId: answer?.selectedOption.id || null,
        selectedOptionText: answer?.selectedOption.text || 'Not answered',
        isCorrect: answer?.isCorrect || false,
        correctOptionId: correctOption?.id,
        correctOptionText: correctOption?.text,
        solutionText: eq.question.solutionText,
        solutionImage: eq.question.solutionImage,
      };
    });

    return {
      examTitle: se.exam.title,
      totalQuestions: se.totalQuestions,
      correct: se.score,
      wrong: se.totalQuestions - se.score,
      percentageScore: Math.round((se.score / se.totalQuestions) * 100),
      isPassed: se.exam.passMark ? se.score >= se.exam.passMark : null,
      timeTakenSeconds: se.timeTakenSeconds,
      passMark: se.exam.passMark,
      questionAnalytics,
    };
  }
}
