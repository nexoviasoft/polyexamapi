import { Subject } from '../../subject/entities/subject.entity.js';
import { ModelTest } from '../../modeltest/entities/modeltest.entity.js';
export declare class ExamType {
    id: string;
    name: string;
    description: string;
    subjects: Subject[];
    modelTests: ModelTest[];
    createdAt: Date;
    updatedAt: Date;
}
