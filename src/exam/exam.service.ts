import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam } from '../entities/exam.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam, StudentExamStatus } from '../entities/student-exam.entity.js';

@Injectable()
export class ExamService {
  constructor(
    @InjectRepository(Exam)
    private readonly examRepository: Repository<Exam>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(StudentExam)
    private readonly studentExamRepository: Repository<StudentExam>,
  ) {}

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
