import { Repository } from 'typeorm';
import { ExamType } from './entities/examtype.entity.js';
import { CreateExamtypeDto } from './dto/create-examtype.dto.js';
import { UpdateExamtypeDto } from './dto/update-examtype.dto.js';
export declare class ExamtypeService {
    private readonly examTypeRepository;
    constructor(examTypeRepository: Repository<ExamType>);
    create(createExamtypeDto: CreateExamtypeDto): Promise<ExamType>;
    findAll(): Promise<ExamType[]>;
    findOne(id: string): Promise<ExamType>;
    update(id: string, updateExamtypeDto: UpdateExamtypeDto): Promise<ExamType>;
    remove(id: string): Promise<ExamType>;
}
