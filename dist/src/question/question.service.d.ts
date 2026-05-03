import { Repository } from 'typeorm';
import { Question } from '../entities/question.entity.js';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Option } from '../entities/option.entity.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { UpdateQuestionDto } from './dto/update-question.dto.js';
export declare class QuestionService {
    private readonly questionRepository;
    private readonly questionBankRepository;
    private readonly teacherRepository;
    private readonly optionRepository;
    constructor(questionRepository: Repository<Question>, questionBankRepository: Repository<QuestionBank>, teacherRepository: Repository<Teacher>, optionRepository: Repository<Option>);
    create(dto: CreateQuestionDto, userId: string): Promise<Question>;
    findByBank(bankId: string, userId: string): Promise<Question[]>;
    deleteQuestion(questionId: string, userId: string): Promise<{
        success: boolean;
    }>;
    updateQuestion(questionId: string, dto: UpdateQuestionDto, userId: string): Promise<Question>;
}
