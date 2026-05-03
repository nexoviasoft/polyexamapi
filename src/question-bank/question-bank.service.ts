import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { CreateQuestionBankDto } from './dto/create-question-bank.dto.js';
import { UpdateQuestionBankDto } from './dto/update-question-bank.dto.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';

@Injectable()
export class QuestionBankService {
  constructor(
    @InjectRepository(QuestionBank)
    private readonly questionBankRepository: Repository<QuestionBank>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(ModelTest)
    private readonly modelTestRepository: Repository<ModelTest>,
  ) {}

  async create(dto: CreateQuestionBankDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');

    if (!dto.subjectId && !dto.modelTestId) {
      throw new NotFoundException('Subject or Model Test is required');
    }
    if (dto.subjectId && dto.modelTestId) {
      throw new ForbiddenException('Select either Subject or Model Test');
    }

    let subject: Subject | null = null;
    let modelTest: ModelTest | null = null;

    if (dto.subjectId) {
      subject = await this.subjectRepository.findOne({
        where: { id: dto.subjectId },
        relations: ['teacher'],
      });
      if (!subject) throw new NotFoundException('Subject not found');
      if (subject.teacher.id !== teacher.id) {
        throw new ForbiddenException('You can only use your own subject');
      }
    }

    if (dto.modelTestId) {
      modelTest = await this.modelTestRepository.findOne({
        where: { id: dto.modelTestId },
        relations: ['teacher'],
      });
      if (!modelTest) throw new NotFoundException('Model Test not found');
      if (modelTest.teacher.id !== teacher.id) {
        throw new ForbiddenException('You can only use your own model test');
      }
    }

    const bank = this.questionBankRepository.create({
      ...dto,
      teacher,
      subject,
      modelTest,
    });
    return await this.questionBankRepository.save(bank);
  }

  async findMyBanks(userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');

    return await this.questionBankRepository
      .createQueryBuilder('bank')
      .leftJoin('bank.teacher', 'teacher')
      .leftJoinAndSelect('bank.subject', 'subject')
      .leftJoinAndSelect('bank.modelTest', 'modelTest')
      .loadRelationCountAndMap('bank.questionCount', 'bank.questions')
      .where('teacher.id = :teacherId', { teacherId: teacher.id })
      .orderBy('bank.createdAt', 'DESC')
      .getMany();
  }

  async findOne(id: string, userId: string) {
    const bank = await this.questionBankRepository.findOne({
      where: { id },
      relations: ['questions', 'questions.options', 'teacher', 'teacher.user', 'subject', 'modelTest'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    return bank;
  }

  async update(id: string, dto: UpdateQuestionBankDto, userId: string) {
    const bank = await this.questionBankRepository.findOne({
      where: { id },
      relations: ['teacher', 'teacher.user', 'subject', 'modelTest'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    if (bank.teacher.user.id !== userId) throw new ForbiddenException('Not owner');

    Object.assign(bank, dto);
    return await this.questionBankRepository.save(bank);
  }

  async delete(id: string, userId: string) {
    const bank = await this.questionBankRepository.findOne({
      where: { id },
      relations: ['teacher', 'teacher.user', 'subject', 'modelTest'],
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
