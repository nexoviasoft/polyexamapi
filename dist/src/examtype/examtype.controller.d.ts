import { ExamtypeService } from './examtype.service.js';
import { CreateExamtypeDto } from './dto/create-examtype.dto.js';
import { UpdateExamtypeDto } from './dto/update-examtype.dto.js';
export declare class ExamtypeController {
    private readonly examtypeService;
    constructor(examtypeService: ExamtypeService);
    create(createExamtypeDto: CreateExamtypeDto): Promise<import("./entities/examtype.entity.js").ExamType>;
    findAll(): Promise<import("./entities/examtype.entity.js").ExamType[]>;
    findOne(id: string): Promise<import("./entities/examtype.entity.js").ExamType>;
    update(id: string, updateExamtypeDto: UpdateExamtypeDto): Promise<import("./entities/examtype.entity.js").ExamType>;
    remove(id: string): Promise<import("./entities/examtype.entity.js").ExamType>;
}
