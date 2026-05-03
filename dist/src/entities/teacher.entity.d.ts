import { User } from './user.entity.js';
import { QuestionBank } from './question-bank.entity.js';
import { Question } from './question.entity.js';
import { Exam } from './exam.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Chapter } from '../chapter/entities/chapter.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
export declare class Teacher {
    id: string;
    user: User;
    phone: string;
    education: string;
    platformName: string;
    location: string;
    photo: string;
    totalEarnings: number;
    isApproved: boolean;
    questionBanks: QuestionBank[];
    questions: Question[];
    exams: Exam[];
    subjects: Subject[];
    chapters: Chapter[];
    modelTests: ModelTest[];
}
