import { StudentExam } from './student-exam.entity.js';
import { Question } from './question.entity.js';
import { Option } from './option.entity.js';
export declare class StudentAnswer {
    id: string;
    studentExam: StudentExam;
    question: Question;
    selectedOption: Option;
    isCorrect: boolean;
}
