import { Student } from '../../entities/student.entity.js';
import { Subject } from '../../subject/entities/subject.entity.js';
import { Chapter } from '../../chapter/entities/chapter.entity.js';
import { ModelTest } from '../../modeltest/entities/modeltest.entity.js';
export declare class Candidatetype {
    id: string;
    name: string;
    description?: string;
    students: Student[];
    subjects: Subject[];
    chapters: Chapter[];
    modelTests: ModelTest[];
}
