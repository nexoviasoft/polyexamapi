import { QuestionService } from './question.service.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { UpdateQuestionDto } from './dto/update-question.dto.js';
export declare class QuestionController {
    private readonly questionService;
    constructor(questionService: QuestionService);
    create(createQuestionDto: CreateQuestionDto, req: any): Promise<import("../entities/question.entity.js").Question>;
    findByBank(bankId: string, req: any): Promise<import("../entities/question.entity.js").Question[]>;
    update(id: string, updateQuestionDto: UpdateQuestionDto, req: any): Promise<import("../entities/question.entity.js").Question>;
    remove(id: string, req: any): Promise<{
        success: boolean;
    }>;
}
