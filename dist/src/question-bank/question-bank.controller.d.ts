import { QuestionBankService } from './question-bank.service.js';
import { UpdateQuestionBankDto } from './dto/update-question-bank.dto.js';
export declare class QuestionBankController {
    private readonly questionBankService;
    constructor(questionBankService: QuestionBankService);
    create(createQuestionBankDto: any, req: any): Promise<import("../entities/question-bank.entity.js").QuestionBank>;
    findMyBanks(req: any): Promise<import("../entities/question-bank.entity.js").QuestionBank[]>;
    findPublicBanks(): Promise<import("../entities/question-bank.entity.js").QuestionBank[]>;
    findOne(id: string, req: any): Promise<import("../entities/question-bank.entity.js").QuestionBank>;
    update(id: string, updateQuestionBankDto: UpdateQuestionBankDto, req: any): Promise<import("../entities/question-bank.entity.js").QuestionBank>;
    remove(id: string, req: any): Promise<{
        success: boolean;
    }>;
}
