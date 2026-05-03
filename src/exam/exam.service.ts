import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam, ExamStatus } from '../entities/exam.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam, StudentExamStatus } from '../entities/student-exam.entity.js';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { ExamQuestion } from '../entities/exam-question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
import { CreateExamDto } from './dto/create-exam.dto.js';
import { UpdateExamDto } from './dto/update-exam.dto.js';

@Injectable()
export class ExamService {
  constructor(
    @InjectRepository(Exam)
    private readonly examRepository: Repository<Exam>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(StudentExam)
    private readonly studentExamRepository: Repository<StudentExam>,
    @InjectRepository(QuestionBank)
    private readonly questionBankRepository: Repository<QuestionBank>,
    @InjectRepository(ExamQuestion)
    private readonly examQuestionRepository: Repository<ExamQuestion>,
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(ModelTest)
    private readonly modelTestRepository: Repository<ModelTest>,
  ) {}

  async createExam(dto: CreateExamDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) throw new NotFoundException('Teacher record not found');
    if (!dto.questionBankId) throw new BadRequestException('questionBankId is required');

    const bank = await this.questionBankRepository.findOne({
      where: { id: dto.questionBankId },
      relations: ['teacher', 'questions'],
    });
    if (!bank) throw new NotFoundException('Question bank not found');
    if (bank.teacher.id !== teacher.id) throw new ForbiddenException('You do not own this question bank');
    if (!bank.questions?.length) throw new BadRequestException('Selected question bank has no questions');

    let subject: Subject | null = null;
    let modelTest: ModelTest | null = null;
    if (dto.subjectId) {
      subject = await this.subjectRepository.findOne({ where: { id: dto.subjectId }, relations: ['teacher'] });
      if (!subject) throw new NotFoundException('Subject not found');
      if (subject.teacher.id !== teacher.id) throw new ForbiddenException('You do not own this subject');
    }
    if (dto.modelTestId) {
      modelTest = await this.modelTestRepository.findOne({ where: { id: dto.modelTestId }, relations: ['teacher'] });
      if (!modelTest) throw new NotFoundException('Model test not found');
      if (modelTest.teacher.id !== teacher.id) throw new ForbiddenException('You do not own this model test');
    }

    const exam = this.examRepository.create({
      title: dto.title,
      description: dto.description || '',
      passMark: dto.passMark ?? 0,
      status: ExamStatus.DRAFT,
      isFree: dto.isFree ?? true,
      price: dto.isFree === false ? Number(dto.price || 0) : 0,
      totalQuestions: bank.questions.length,
      durationMinutes: Number(dto.durationMinutes || 20),
      teacher,
      subject: subject || undefined,
      modelTest: modelTest || undefined,
    });

    const savedExam = await this.examRepository.save(exam);
    const mappings: ExamQuestion[] = bank.questions.map((question) =>
      this.examQuestionRepository.create({
        exam: savedExam,
        question,
      }),
    );
    await this.examQuestionRepository.save(mappings);

    return this.getExamById(savedExam.id, userId);
  }

  async getMyExams(userId: string) {
    const exams = await this.examRepository.find({
      where: { teacher: { user: { id: userId } } },
      relations: ['subject', 'modelTest', 'examQuestions'],
      order: { createdAt: 'DESC' },
    });

    return Promise.all(
      exams.map(async (exam) => {
        const attempts = await this.studentExamRepository.count({
          where: { exam: { id: exam.id } },
        });
        return {
          ...exam,
          attempts,
          questionCount: exam.examQuestions?.length || exam.totalQuestions || 0,
        };
      }),
    );
  }

  async getExamById(examId: string, userId: string) {
    const exam = await this.examRepository.findOne({
      where: { id: examId, teacher: { user: { id: userId } } },
      relations: ['teacher', 'subject', 'modelTest', 'examQuestions', 'examQuestions.question'],
    });
    if (!exam) throw new NotFoundException('Exam not found');

    const attempts = await this.studentExamRepository.count({
      where: { exam: { id: exam.id } },
    });

    return {
      ...exam,
      attempts,
      questionCount: exam.examQuestions?.length || exam.totalQuestions || 0,
    };
  }

  async updateExam(examId: string, dto: UpdateExamDto, userId: string) {
    const exam = await this.examRepository.findOne({
      where: { id: examId, teacher: { user: { id: userId } } },
      relations: ['teacher'],
    });
    if (!exam) throw new NotFoundException('Exam not found');

    if (dto.title !== undefined) exam.title = dto.title;
    if (dto.description !== undefined) exam.description = dto.description;
    if (dto.passMark !== undefined) exam.passMark = dto.passMark;
    if (dto.durationMinutes !== undefined) exam.durationMinutes = Number(dto.durationMinutes || 20);
    if (dto.isFree !== undefined) {
      exam.isFree = dto.isFree;
      if (dto.isFree) exam.price = 0;
    }
    if (dto.price !== undefined && !exam.isFree) {
      exam.price = Number(dto.price || 0);
    }

    await this.examRepository.save(exam);
    return this.getExamById(exam.id, userId);
  }

  async publishExam(examId: string, userId: string) {
    const exam = await this.examRepository.findOne({
      where: { id: examId, teacher: { user: { id: userId } } },
      relations: ['teacher'],
    });
    if (!exam) throw new NotFoundException('Exam not found');

    exam.status = ExamStatus.PUBLISHED;
    await this.examRepository.save(exam);
    return this.getExamById(exam.id, userId);
  }

  async getExamAnalytics(examId: string, userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!teacher) {
      throw new NotFoundException('Teacher record not found');
    }

    const exam = await this.examRepository.findOne({
      where: { id: examId },
      relations: ['examQuestions', 'examQuestions.question'],
    });

    if (!exam) {
      throw new NotFoundException('Exam not found');
    }

    // Verify ownership via teacher relation
    // We need to load the teacher relation in the query or compare IDs
    const examWithTeacher = await this.examRepository.findOne({
        where: { id: examId },
        relations: ['teacher']
    });
    
    if (!examWithTeacher || !examWithTeacher.teacher || examWithTeacher.teacher.id !== teacher.id) {
      throw new ForbiddenException('You do not own this exam');
    }

    const completedExams = await this.studentExamRepository.find({
      where: { exam: { id: examId }, status: StudentExamStatus.COMPLETED },
      relations: ['answers', 'answers.question'],
    });

    const totalAttempts = await this.studentExamRepository.count({
      where: { exam: { id: examId } },
    });

    const totalCompleted = completedExams.length;
    
    let averageScore = 0;
    let averagePercentage = 0;
    let passCount = 0;
    let failCount = 0;
    let totalRevenue = 0;

    if (totalCompleted > 0) {
      const totalScore = completedExams.reduce((sum, se) => sum + se.score, 0);
      averageScore = totalScore / totalCompleted;
      
      const totalPercentage = completedExams.reduce((sum, se) => {
        const percentage = (se.score / se.totalQuestions) * 100;
        return sum + percentage;
      }, 0);
      averagePercentage = totalPercentage / totalCompleted;

      if (exam.passMark !== null) {
        passCount = completedExams.filter(se => se.score >= exam.passMark).length;
        failCount = totalCompleted - passCount;
      }

      // Calculate revenue from StudentExams that were paid
      // Actually, revenue is better calculated from Payment records if we want precision,
      // but here we can check isPaid and exam.price
      totalRevenue = completedExams.filter(se => se.isPaid).length * exam.price;
    }

    const questionWiseStats = exam.examQuestions.map(eq => {
      const questionId = eq.question.id;
      const questionText = eq.question.text;
      
      const responses = completedExams.flatMap(se => se.answers.filter(a => a.question.id === questionId));
      const totalAnswered = responses.length;
      const correctCount = responses.filter(a => a.isCorrect).length;
      const wrongCount = totalAnswered - correctCount;
      const correctPercentage = totalAnswered > 0 ? (correctCount / totalAnswered) * 100 : 0;

      return {
        questionId,
        questionText,
        totalAnswered,
        correctCount,
        wrongCount,
        correctPercentage,
      };
    });

    return {
      examTitle: exam.title,
      totalAttempts,
      totalCompleted,
      averageScore: Math.round(averageScore * 100) / 100,
      averagePercentage: Math.round(averagePercentage * 100) / 100,
      passCount: exam.passMark !== null ? passCount : null,
      failCount: exam.passMark !== null ? failCount : null,
      totalRevenue,
      totalRevenueInTaka: totalRevenue / 100,
      questionWiseStats,
    };
  }
}
