import { Question } from './question.entity.js';
export declare class Option {
    id: string;
    text: string;
    isCorrect: boolean;
    question: Question;
}
