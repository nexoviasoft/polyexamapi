import { CandidatetypeService } from './candidatetype.service';
import { CreateCandidatetypeDto } from './dto/create-candidatetype.dto';
import { UpdateCandidatetypeDto } from './dto/update-candidatetype.dto';
export declare class CandidatetypeController {
    private readonly candidatetypeService;
    constructor(candidatetypeService: CandidatetypeService);
    create(createCandidatetypeDto: CreateCandidatetypeDto): Promise<import("./entities/candidatetype.entity").Candidatetype>;
    findAll(): Promise<import("./entities/candidatetype.entity").Candidatetype[]>;
    findOne(id: string): Promise<import("./entities/candidatetype.entity").Candidatetype>;
    update(id: string, updateCandidatetypeDto: UpdateCandidatetypeDto): Promise<import("./entities/candidatetype.entity").Candidatetype>;
    remove(id: string): Promise<import("./entities/candidatetype.entity").Candidatetype>;
}
