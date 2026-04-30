import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Candidatetype } from './entities/candidatetype.entity';
import { CreateCandidatetypeDto } from './dto/create-candidatetype.dto';
import { UpdateCandidatetypeDto } from './dto/update-candidatetype.dto';

@Injectable()
export class CandidatetypeService {
  constructor(
    @InjectRepository(Candidatetype)
    private readonly repo: Repository<Candidatetype>,
  ) { }
  async create(createCandidatetypeDto: CreateCandidatetypeDto) {
    const { name, description } = createCandidatetypeDto;

    const existing = await this.repo.findOne({ where: { name } });
    if (existing) throw new ConflictException(`Type "${name}" already exists`);

    const candidateType = this.repo.create({ name, description });
    return this.repo.save(candidateType);
  }

  async findAll() {
    return this.repo.find();
  }

  async findOne(id: string) {
    const candidateType = await this.repo.findOne({ where: { id } });
    if (!candidateType) throw new NotFoundException('Candidate Type not found');
    return candidateType;
  }

  async update(id: string, updateCandidatetypeDto: UpdateCandidatetypeDto) {
    const candidateType = await this.findOne(id);

    const { name, description } = updateCandidatetypeDto;

    if (name && name !== candidateType.name) {
      const exists = await this.repo.findOne({ where: { name } });
      if (exists) throw new ConflictException(`Type "${name}" already exists`);
      candidateType.name = name;
    }

    if (description !== undefined) {
      candidateType.description = description;
    }

    return this.repo.save(candidateType);
  }

  async remove(id: string) {
    const candidateType = await this.findOne(id);
    return this.repo.remove(candidateType);
  }
}
