import { Repository, DataSource } from 'typeorm';
import { StudentExam, StudentExamStatus } from '../entities/student-exam.entity.js';
import { StudentAnswer } from '../entities/student-answer.entity.js';
import { Payment } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam } from '../entities/exam.entity.js';
import { Option } from '../entities/option.entity.js';
import { SubmitExamDto } from './dto/submit-exam.dto.js';
export declare class StudentExamService {
    private readonly studentExamRepository;
    private readonly studentAnswerRepository;
    private readonly paymentRepository;
    private readonly studentRepository;
    private readonly examRepository;
    private readonly optionRepository;
    private readonly dataSource;
    constructor(studentExamRepository: Repository<StudentExam>, studentAnswerRepository: Repository<StudentAnswer>, paymentRepository: Repository<Payment>, studentRepository: Repository<Student>, examRepository: Repository<Exam>, optionRepository: Repository<Option>, dataSource: DataSource);
    startExam(examId: string, userId: string): Promise<{
        studentExamId: string;
        examTitle: string;
        totalQuestions: number;
        startedAt: Date;
        resumed: boolean;
    } | {
        studentExamId: string;
        examTitle: string;
        totalQuestions: number;
        startedAt: Date;
        resumed?: undefined;
    }>;
    submitExam(dto: SubmitExamDto, userId: string): Promise<{
        studentExamId: string;
        examId: string;
        subjectId: string | null;
        modelTestId: string | null;
        examTitle: string;
        totalQuestions: number;
        correct: number;
        wrong: number;
        percentageScore: number;
        isPassed: boolean | null;
        timeTakenSeconds: number;
        passMark: number;
        questionAnalytics: {
            questionId: string;
            questionText: string;
            selectedOptionId: string | null;
            selectedOptionText: string;
            isCorrect: boolean;
            correctOptionId: string | undefined;
            correctOptionText: string | undefined;
            solutionText: string;
            solutionImage: string;
        }[];
    }>;
    private getCompletedRecordForResult;
    getExamSession(studentExamId: string, userId: string): Promise<{
        studentExamId: string;
        examId: string;
        examTitle: string;
        startedAt: Date;
        totalQuestions: number;
        durationMinutes: number;
        durationSeconds: number;
        questions: {
            id: string;
            text: string;
            options: {
                id: string;
                text: string;
            }[];
        }[];
    }>;
    getMyExamHistory(userId: string): Promise<{
        studentExamId: string;
        examId: string;
        examTitle: string;
        teacherName: string;
        score: number;
        totalQuestions: number;
        percentageScore: number;
        status: StudentExamStatus;
        isPaid: boolean;
        startedAt: Date;
        completedAt: Date;
    }[]>;
    getExamResult(studentExamId: string, userId: string): Promise<{
        studentExamId: string;
        examId: string;
        subjectId: string | null;
        modelTestId: string | null;
        examTitle: string;
        totalQuestions: number;
        correct: number;
        wrong: number;
        percentageScore: number;
        isPassed: boolean | null;
        timeTakenSeconds: number;
        passMark: number;
        questionAnalytics: {
            questionId: string;
            questionText: string;
            selectedOptionId: string | null;
            selectedOptionText: string;
            isCorrect: boolean;
            correctOptionId: string | undefined;
            correctOptionText: string | undefined;
            solutionText: string;
            solutionImage: string;
        }[];
    }>;
    getLeaderboard(examId: string): Promise<{
        rank: number;
        studentName: string;
        score: number;
        timeTakenSeconds: number;
        completedAt: Date;
    }[]>;
    getSubjectLeaderboard(subjectId: string): Promise<{
        rank: number;
        studentName: any;
        score: number;
        timeTakenSeconds: number;
    }[]>;
    getModelTestLeaderboard(modelTestId: string): Promise<{
        rank: number;
        studentName: any;
        score: number;
        timeTakenSeconds: number;
    }[]>;
    getSubjectAnalytics(subjectId: string, userId: string): Promise<{
        examTitle: string;
        score: number;
        totalQuestions: number;
        percentageScore: number;
        completedAt: Date;
    }[]>;
    getModelTestAnalytics(modelTestId: string, userId: string): Promise<{
        examTitle: string;
        score: number;
        totalQuestions: number;
        percentageScore: number;
        completedAt: Date;
    }[]>;
    private buildAnalyticsResponse;
}
