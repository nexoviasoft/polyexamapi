import { User } from './user.entity.js';
import { StudentExam } from './student-exam.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
export declare class Student {
    id: string;
    user: User;
    phone: string;
    institute: string;
    department: string;
    photo: string;
    freeExamsRemaining: number;
    exams: StudentExam[];
    candidateTypes: Candidatetype[];
}
