import { Repository } from 'typeorm';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { CreateQuestionBankDto } from './dto/create-question-bank.dto.js';
import { UpdateQuestionBankDto } from './dto/update-question-bank.dto.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
export declare class QuestionBankService {
    private readonly questionBankRepository;
    private readonly teacherRepository;
    private readonly subjectRepository;
    private readonly modelTestRepository;
    constructor(questionBankRepository: Repository<QuestionBank>, teacherRepository: Repository<Teacher>, subjectRepository: Repository<Subject>, modelTestRepository: Repository<ModelTest>);
    create(dto: CreateQuestionBankDto, userId: string): Promise<QuestionBank>;
    findMyBanks(userId: string): Promise<QuestionBank[]>;
    findOne(id: string, userId: string): Promise<QuestionBank>;
    update(id: string, dto: UpdateQuestionBankDto, userId: string): Promise<QuestionBank>;
    delete(id: string, userId: string): Promise<{
        success: boolean;
    }>;
    findPublicBanks(): Promise<QuestionBank[]>;
}
