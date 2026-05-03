import { Repository } from 'typeorm';
import { Subject } from './entities/subject.entity.js';
import { CreateSubjectDto } from './dto/create-subject.dto.js';
import { UpdateSubjectDto } from './dto/update-subject.dto.js';
import { ExamType } from '../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Student } from '../entities/student.entity.js';
export declare class SubjectService {
    private readonly subjectRepository;
    private readonly examTypeRepository;
    private readonly candidateTypeRepository;
    private readonly teacherRepository;
    private readonly studentRepository;
    constructor(subjectRepository: Repository<Subject>, examTypeRepository: Repository<ExamType>, candidateTypeRepository: Repository<Candidatetype>, teacherRepository: Repository<Teacher>, studentRepository: Repository<Student>);
    create(createSubjectDto: CreateSubjectDto, userId: string): Promise<Subject>;
    findAll(userId: string): Promise<Subject[]>;
    findAllForStudent(userId: string): Promise<Subject[]>;
    findOneForStudent(id: string, userId: string): Promise<Subject>;
    findOne(id: string, userId: string): Promise<Subject>;
    update(id: string, updateSubjectDto: UpdateSubjectDto, userId: string): Promise<Subject>;
    remove(id: string, userId: string): Promise<Subject>;
}
