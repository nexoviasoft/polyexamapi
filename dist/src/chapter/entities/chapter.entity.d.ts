import { Subject } from '../../subject/entities/subject.entity.js';
import { Candidatetype } from '../../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../../entities/teacher.entity.js';
import { Exam } from '../../entities/exam.entity.js';
export declare class Chapter {
    id: string;
    name: string;
    subject: Subject;
    candidateType: Candidatetype;
    teacher: Teacher;
    exams: Exam[];
    createdAt: Date;
    updatedAt: Date;
}
