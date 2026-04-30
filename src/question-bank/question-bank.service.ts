import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { CreateQuestionBankDto } from './dto/create-question-bank.dto.js';
import { UpdateQuestionBankDto } from './dto/update-question-bank.dto.js';

@Injectable()
export class QuestionBankService {
  constructor(
    @InjectRepository(QuestionBank)
    private readonly questionBankRepository: Repository<QuestionBank>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
  ) {}

  async create(dto: CreateQuestionBankDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');

    const bank = this.questionBankRepository.create({
      ...dto,
      teacher,
    });
    return await this.questionBankRepository.save(bank);
  }

  async findMyBanks(userId: string) {
    return await this.questionBankRepository
      .createQueryBuilder('bank')
      .leftJoin('bank.teacher', 'teacher')
      .leftJoin('teacher.user', 'user')
      .loadRelationCountAndMap('bank.questionCount', 'bank.questions')
      .where('user.id = :userId', { userId })
      .getMany();
  }

  async findOne(id: string, userId: string) {
    const bank = await this.questionBankRepository.findOne({
      where: { id },
      relations: ['questions', 'questions.options', 'teacher', 'teacher.user'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    return bank;
  }

  async update(id: string, dto: UpdateQuestionBankDto, userId: string) {
    const bank = await this.questionBankRepository.findOne({
      where: { id },
      relations: ['teacher', 'teacher.user'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    if (bank.teacher.user.id !== userId) throw new ForbiddenException('Not owner');

    Object.assign(bank, dto);
    return await this.questionBankRepository.save(bank);
  }

  async delete(id: string, userId: string) {
    const bank = await this.questionBankRepository.findOne({
      where: { id },
      relations: ['teacher', 'teacher.user'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    if (bank.teacher.user.id !== userId) throw new ForbiddenException('Not owner');

    await this.questionBankRepository.remove(bank);
    return { success: true };
  }

  async findPublicBanks() {
    return await this.questionBankRepository
      .createQueryBuilder('bank')
      .leftJoinAndSelect('bank.teacher', 'teacher')
      .leftJoinAndSelect('teacher.user', 'user')
      .loadRelationCountAndMap('bank.questionCount', 'bank.questions')
      .where('bank.isPublic = :isPublic', { isPublic: true })
      .select([
        'bank.id',
        'bank.name',
        'bank.description',
        'bank.createdAt',
        'teacher.id',
        'user.name',
      ])
      .getMany();
  }
}
