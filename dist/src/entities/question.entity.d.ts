import { QuestionBank } from './question-bank.entity';
import { Teacher } from './teacher.entity';
import { Option } from './option.entity';
export declare class Question {
    id: string;
    text: string;
    questionBank: QuestionBank;
    teacher: Teacher;
    options: Option[];
    solutionText: string;
    solutionImage: string;
    createdAt: Date;
}
