import { Teacher } from './teacher.entity.js';
import { Question } from './question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
export declare class QuestionBank {
    id: string;
    name: string;
    description: string;
    teacher: Teacher;
    subject: Subject | null;
    modelTest: ModelTest | null;
    questions: Question[];
    isPublic: boolean;
    createdAt: Date;
    questionCount?: number;
}
