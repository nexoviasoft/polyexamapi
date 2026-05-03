import { Repository } from 'typeorm';
import { ModelTest } from './entities/modeltest.entity.js';
import { CreateModeltestDto } from './dto/create-modeltest.dto.js';
import { UpdateModeltestDto } from './dto/update-modeltest.dto.js';
import { ExamType } from '../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Student } from '../entities/student.entity.js';
export declare class ModeltestService {
    private readonly modelTestRepository;
    private readonly examTypeRepository;
    private readonly candidateTypeRepository;
    private readonly subjectRepository;
    private readonly teacherRepository;
    private readonly studentRepository;
    constructor(modelTestRepository: Repository<ModelTest>, examTypeRepository: Repository<ExamType>, candidateTypeRepository: Repository<Candidatetype>, subjectRepository: Repository<Subject>, teacherRepository: Repository<Teacher>, studentRepository: Repository<Student>);
    create(createModeltestDto: CreateModeltestDto, userId: string): Promise<ModelTest>;
    findAll(userId: string): Promise<ModelTest[]>;
    findAllForStudent(userId: string): Promise<ModelTest[]>;
    findOneForStudent(id: string, userId: string): Promise<ModelTest>;
    findOne(id: string, userId: string): Promise<ModelTest>;
    update(id: string, updateModeltestDto: UpdateModeltestDto, userId: string): Promise<ModelTest>;
    remove(id: string, userId: string): Promise<ModelTest>;
}
