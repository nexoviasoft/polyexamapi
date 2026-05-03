import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Question } from '../entities/question.entity.js';
import { QuestionBank } from '../entities/question-bank.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Option } from '../entities/option.entity.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { UpdateQuestionDto } from './dto/update-question.dto.js';

@Injectable()
export class QuestionService {
  constructor(
    @InjectRepository(Question)
    private readonly questionRepository: Repository<Question>,
    @InjectRepository(QuestionBank)
    private readonly questionBankRepository: Repository<QuestionBank>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Option)
    private readonly optionRepository: Repository<Option>,
  ) {}

  async create(dto: CreateQuestionDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');

    const bank = await this.questionBankRepository.findOne({
      where: { id: dto.questionBankId },
      relations: ['teacher'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    if (bank.teacher.id !== teacher.id) throw new ForbiddenException('Not owner of the bank');

    const question = this.questionRepository.create({
      text: dto.text,
      questionBank: bank,
      teacher,
      solutionText: dto.solutionText,
      solutionImage: dto.solutionImage,
      options: dto.options.map((opt) => ({
        text: opt.text,
        isCorrect: opt.isCorrect,
      })),
    });

    return await this.questionRepository.save(question);
  }

  async findByBank(bankId: string, userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');

    const bank = await this.questionBankRepository.findOne({
      where: { id: bankId },
      relations: ['teacher'],
    });

    if (!bank) throw new NotFoundException('Question bank not found');
    if (bank.teacher.id !== teacher.id) throw new ForbiddenException('Not owner of the bank');

    return await this.questionRepository.find({
      where: { questionBank: { id: bankId } },
      relations: ['options'],
    });
  }

  async deleteQuestion(questionId: string, userId: string) {
    const question = await this.questionRepository.findOne({
      where: { id: questionId },
      relations: ['teacher', 'teacher.user'],
    });

    if (!question) throw new NotFoundException('Question not found');
    if (question.teacher.user.id !== userId) throw new ForbiddenException('Not owner of the question');

    await this.questionRepository.remove(question);
    return { success: true };
  }

  async updateQuestion(questionId: string, dto: UpdateQuestionDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');

    const question = await this.questionRepository.findOne({
      where: { id: questionId },
      relations: ['teacher', 'options'],
    });

    if (!question) throw new NotFoundException('Question not found');
    if (question.teacher.id !== teacher.id) throw new ForbiddenException('Not owner of the question');

    if (dto.text !== undefined) question.text = dto.text;
    if (dto.solutionText !== undefined) question.solutionText = dto.solutionText;
    if (dto.solutionImage !== undefined) question.solutionImage = dto.solutionImage;

    if (dto.options) {
      await this.optionRepository.delete({ question: { id: question.id } as any });
      question.options = dto.options.map((opt) =>
        this.optionRepository.create({
          text: opt.text,
          isCorrect: opt.isCorrect,
          question,
        }),
      );
    }

    return this.questionRepository.save(question);
  }
}
