import { SubjectService } from './subject.service.js';
import { CreateSubjectDto } from './dto/create-subject.dto.js';
import { UpdateSubjectDto } from './dto/update-subject.dto.js';
export declare class SubjectController {
    private readonly subjectService;
    constructor(subjectService: SubjectService);
    create(createSubjectDto: CreateSubjectDto, req: any): Promise<import("./entities/subject.entity.js").Subject>;
    findAll(req: any): Promise<import("./entities/subject.entity.js").Subject[]>;
    findAllForStudent(req: any): Promise<import("./entities/subject.entity.js").Subject[]>;
    findOneForStudent(id: string, req: any): Promise<import("./entities/subject.entity.js").Subject>;
    findOne(id: string, req: any): Promise<import("./entities/subject.entity.js").Subject>;
    update(id: string, updateSubjectDto: UpdateSubjectDto, req: any): Promise<import("./entities/subject.entity.js").Subject>;
    remove(id: string, req: any): Promise<import("./entities/subject.entity.js").Subject>;
}
