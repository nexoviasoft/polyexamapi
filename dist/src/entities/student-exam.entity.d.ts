import { Student } from './student.entity.js';
import { Exam } from './exam.entity.js';
import { StudentAnswer } from './student-answer.entity.js';
export declare enum StudentExamStatus {
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed"
}
export declare class StudentExam {
    id: string;
    student: Student;
    exam: Exam;
    status: StudentExamStatus;
    score: number;
    totalQuestions: number;
    isPaid: boolean;
    timeTakenSeconds: number;
    answers: StudentAnswer[];
    startedAt: Date;
    completedAt: Date;
}
