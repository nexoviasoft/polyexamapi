import { StudentExamService } from './student-exam.service.js';
import { StartExamDto } from './dto/start-exam.dto.js';
import { SubmitExamDto } from './dto/submit-exam.dto.js';
export declare class StudentExamController {
    private readonly studentExamService;
    constructor(studentExamService: StudentExamService);
    startExam(dto: StartExamDto, req: any): Promise<{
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
    submitExam(dto: SubmitExamDto, req: any): Promise<{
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
    getHistory(req: any): Promise<{
        studentExamId: string;
        examId: string;
        examTitle: string;
        teacherName: string;
        score: number;
        totalQuestions: number;
        percentageScore: number;
        status: import("../entities/student-exam.entity.js").StudentExamStatus;
        isPaid: boolean;
        startedAt: Date;
        completedAt: Date;
    }[]>;
    getResult(studentExamId: string, req: any): Promise<{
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
    getSession(studentExamId: string, req: any): Promise<{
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
    getSubjectAnalytics(subjectId: string, req: any): Promise<{
        examTitle: string;
        score: number;
        totalQuestions: number;
        percentageScore: number;
        completedAt: Date;
    }[]>;
    getModelTestAnalytics(modelTestId: string, req: any): Promise<{
        examTitle: string;
        score: number;
        totalQuestions: number;
        percentageScore: number;
        completedAt: Date;
    }[]>;
}
