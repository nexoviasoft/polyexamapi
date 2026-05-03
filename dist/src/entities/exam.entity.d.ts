import { Teacher } from './teacher.entity.js';
import { ExamQuestion } from './exam-question.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Chapter } from '../chapter/entities/chapter.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
export declare enum ExamStatus {
    DRAFT = "draft",
    PUBLISHED = "published"
}
export declare class Exam {
    id: string;
    title: string;
    description: string;
    status: ExamStatus;
    price: number;
    isFree: boolean;
    totalQuestions: number;
    durationMinutes: number;
    passMark: number;
    teacher: Teacher;
    examQuestions: ExamQuestion[];
    subject: Subject;
    chapter: Chapter;
    modelTest: ModelTest;
    createdAt: Date;
}
