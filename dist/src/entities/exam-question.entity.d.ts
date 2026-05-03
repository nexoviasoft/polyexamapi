import { Exam } from './exam.entity.js';
import { Question } from './question.entity.js';
export declare class ExamQuestion {
    id: string;
    exam: Exam;
    question: Question;
}
