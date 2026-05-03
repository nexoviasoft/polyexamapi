import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Chapter } from './entities/chapter.entity.js';
import { CreateChapterDto } from './dto/create-chapter.dto.js';
import { UpdateChapterDto } from './dto/update-chapter.dto.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../entities/teacher.entity.js';

@Injectable()
export class ChapterService {
  constructor(
    @InjectRepository(Chapter)
    private readonly chapterRepository: Repository<Chapter>,
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(Candidatetype)
    private readonly candidateTypeRepository: Repository<Candidatetype>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
  ) {}

  async create(createChapterDto: CreateChapterDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    const subject = await this.subjectRepository.findOne({
      where: { id: createChapterDto.subjectId },
      relations: ['candidateType'],
    });
    if (!subject) {
      throw new NotFoundException('Subject not found');
    }

    let candidateType: Candidatetype | null = subject.candidateType ?? null;
    if (createChapterDto.candidateTypeId) {
      candidateType = await this.candidateTypeRepository.findOne({ where: { id: createChapterDto.candidateTypeId } });
    }

    if (!candidateType) {
      throw new NotFoundException('CandidateType not found');
    }

    const chapter = this.chapterRepository.create({
      ...createChapterDto,
      subject,
      candidateType,
      teacher,
    });

    return this.chapterRepository.save(chapter);
  }

  async findAll(userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    return this.chapterRepository.find({
      where: { teacher: { id: teacher.id } },
      relations: ['subject', 'candidateType'],
    });
  }

  async findOne(id: string, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    const chapter = await this.chapterRepository.findOne({
      where: { id },
      relations: ['subject', 'candidateType', 'teacher'],
    });

    if (!chapter) {
      throw new NotFoundException(`Chapter with ID ${id} not found`);
    }

    if (chapter.teacher.id !== teacher.id) {
      throw new ForbiddenException('You can only access your own chapters');
    }

    return chapter;
  }

  async update(id: string, updateChapterDto: UpdateChapterDto, userId: string) {
    const chapter = await this.findOne(id, userId);

    if (updateChapterDto.subjectId) {
      const subject = await this.subjectRepository.findOne({ where: { id: updateChapterDto.subjectId } });
      if (!subject) throw new NotFoundException('Subject not found');
      chapter.subject = subject;
    }

    if (updateChapterDto.candidateTypeId) {
      const candidateType = await this.candidateTypeRepository.findOne({ where: { id: updateChapterDto.candidateTypeId } });
      if (!candidateType) throw new NotFoundException('CandidateType not found');
      chapter.candidateType = candidateType;
    }

    if (updateChapterDto.name !== undefined) chapter.name = updateChapterDto.name;

    return this.chapterRepository.save(chapter);
  }

  async remove(id: string, userId: string) {
    const chapter = await this.findOne(id, userId);
    return this.chapterRepository.remove(chapter);
  }
}
