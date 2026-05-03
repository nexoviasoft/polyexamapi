import { Repository } from 'typeorm';
import { Candidatetype } from './entities/candidatetype.entity';
import { CreateCandidatetypeDto } from './dto/create-candidatetype.dto';
import { UpdateCandidatetypeDto } from './dto/update-candidatetype.dto';
export declare class CandidatetypeService {
    private readonly repo;
    constructor(repo: Repository<Candidatetype>);
    create(createCandidatetypeDto: CreateCandidatetypeDto): Promise<Candidatetype>;
    findAll(): Promise<Candidatetype[]>;
    findOne(id: string): Promise<Candidatetype>;
    update(id: string, updateCandidatetypeDto: UpdateCandidatetypeDto): Promise<Candidatetype>;
    remove(id: string): Promise<Candidatetype>;
}
