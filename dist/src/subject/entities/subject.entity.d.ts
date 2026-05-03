import { ExamType } from '../../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../../entities/teacher.entity.js';
import { Chapter } from '../../chapter/entities/chapter.entity.js';
import { ModelTest } from '../../modeltest/entities/modeltest.entity.js';
import { Exam } from '../../entities/exam.entity.js';
export declare class Subject {
    id: string;
    name: string;
    price: number;
    isFree: boolean;
    isPublic: boolean;
    examType: ExamType;
    candidateType: Candidatetype;
    teacher: Teacher;
    chapters: Chapter[];
    modelTests: ModelTest[];
    exams: Exam[];
    createdAt: Date;
    updatedAt: Date;
}
