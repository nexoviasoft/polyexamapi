import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExamType } from './entities/examtype.entity.js';
import { CreateExamtypeDto } from './dto/create-examtype.dto.js';
import { UpdateExamtypeDto } from './dto/update-examtype.dto.js';

@Injectable()
export class ExamtypeService {
  constructor(
    @InjectRepository(ExamType)
    private readonly examTypeRepository: Repository<ExamType>,
  ) {}

  create(createExamtypeDto: CreateExamtypeDto) {
    const newExamType = this.examTypeRepository.create(createExamtypeDto);
    return this.examTypeRepository.save(newExamType);
  }

  findAll() {
    return this.examTypeRepository.find();
  }

  async findOne(id: string) {
    const examType = await this.examTypeRepository.findOne({ where: { id } });
    if (!examType) {
      throw new NotFoundException(`ExamType with ID ${id} not found`);
    }
    return examType;
  }

  async update(id: string, updateExamtypeDto: UpdateExamtypeDto) {
    const examType = await this.findOne(id);
    this.examTypeRepository.merge(examType, updateExamtypeDto);
    return this.examTypeRepository.save(examType);
  }

  async remove(id: string) {
    const examType = await this.findOne(id);
    return this.examTypeRepository.remove(examType);
  }
}
