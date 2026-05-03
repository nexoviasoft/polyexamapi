import { ExamType } from '../../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../../candidatetype/entities/candidatetype.entity.js';
import { Subject } from '../../subject/entities/subject.entity.js';
import { Teacher } from '../../entities/teacher.entity.js';
import { Exam } from '../../entities/exam.entity.js';
export declare class ModelTest {
    id: string;
    name: string;
    price: number;
    isFree: boolean;
    isPublic: boolean;
    examType: ExamType;
    candidateType: Candidatetype;
    subject: Subject | null;
    teacher: Teacher;
    exams: Exam[];
    createdAt: Date;
    updatedAt: Date;
}
