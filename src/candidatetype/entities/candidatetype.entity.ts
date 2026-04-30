import { PrimaryGeneratedColumn, Entity, Column, ManyToMany } from 'typeorm';
import { Student } from '../../entities/student.entity.js';
import { Subject } from '../../subject/entities/subject.entity.js';
import { Chapter } from '../../chapter/entities/chapter.entity.js';
import { ModelTest } from '../../modeltest/entities/modeltest.entity.js';
import { OneToMany } from 'typeorm';

@Entity('candidate_types')
export class Candidatetype {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    name: string; // e.g., "Student", "Professional"

    @Column({ nullable: true })
    description?: string;

    @ManyToMany(() => Student, (student) => student.candidateTypes)
    students: Student[];

    @OneToMany(() => Subject, (subject) => subject.candidateType)
    subjects: Subject[];

    @OneToMany(() => Chapter, (chapter) => chapter.candidateType)
    chapters: Chapter[];

    @OneToMany(() => ModelTest, (modelTest) => modelTest.candidateType)
    modelTests: ModelTest[];
}
