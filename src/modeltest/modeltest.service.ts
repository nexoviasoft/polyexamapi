import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModelTest } from './entities/modeltest.entity.js';
import { CreateModeltestDto } from './dto/create-modeltest.dto.js';
import { UpdateModeltestDto } from './dto/update-modeltest.dto.js';
import { ExamType } from '../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Student } from '../entities/student.entity.js';

@Injectable()
export class ModeltestService {
  constructor(
    @InjectRepository(ModelTest)
    private readonly modelTestRepository: Repository<ModelTest>,
    @InjectRepository(ExamType)
    private readonly examTypeRepository: Repository<ExamType>,
    @InjectRepository(Candidatetype)
    private readonly candidateTypeRepository: Repository<Candidatetype>,
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async create(createModeltestDto: CreateModeltestDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    const examType = await this.examTypeRepository.findOne({ where: { id: createModeltestDto.examTypeId } });
    if (!examType) {
      throw new NotFoundException('ExamType not found');
    }

    const candidateType = await this.candidateTypeRepository.findOne({ where: { id: createModeltestDto.candidateTypeId } });
    if (!candidateType) {
      throw new NotFoundException('CandidateType not found');
    }

    let subject = null;
    if (createModeltestDto.subjectId) {
      subject = await this.subjectRepository.findOne({ where: { id: createModeltestDto.subjectId } });
      if (!subject) throw new NotFoundException('Subject not found');
    }

    const modelTest = this.modelTestRepository.create({
      ...createModeltestDto,
      examType,
      candidateType,
      subject,
      teacher,
    });

    return this.modelTestRepository.save(modelTest);
  }

  async findAll(userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    return this.modelTestRepository.find({
      where: { teacher: { id: teacher.id } },
      relations: ['examType', 'candidateType', 'subject'],
    });
  }

  async findAllForStudent(userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
      relations: ['candidateTypes'],
    });
    if (!student) throw new NotFoundException('Student profile not found');

    const candidateTypeIds = student.candidateTypes.map(ct => ct.id);

    if (candidateTypeIds.length === 0) {
      return [];
    }

    return this.modelTestRepository.createQueryBuilder('modelTest')
      .leftJoinAndSelect('modelTest.examType', 'examType')
      .leftJoinAndSelect('modelTest.teacher', 'teacher')
      .leftJoinAndSelect('teacher.user', 'user')
      .leftJoinAndSelect('modelTest.candidateType', 'candidateType')
      .leftJoinAndSelect('modelTest.subject', 'subject')
      .where('modelTest.candidateType IN (:...candidateTypeIds)', { candidateTypeIds })
      .getMany();
  }

  async findOne(id: string, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    const modelTest = await this.modelTestRepository.findOne({
      where: { id },
      relations: ['examType', 'candidateType', 'subject', 'teacher'],
    });

    if (!modelTest) {
      throw new NotFoundException(`ModelTest with ID ${id} not found`);
    }

    if (modelTest.teacher.id !== teacher.id) {
      throw new ForbiddenException('You can only access your own model tests');
    }

    return modelTest;
  }

  async update(id: string, updateModeltestDto: UpdateModeltestDto, userId: string) {
    const modelTest = await this.findOne(id, userId);

    if (updateModeltestDto.examTypeId) {
      const examType = await this.examTypeRepository.findOne({ where: { id: updateModeltestDto.examTypeId } });
      if (!examType) throw new NotFoundException('ExamType not found');
      modelTest.examType = examType;
    }

    if (updateModeltestDto.candidateTypeId) {
      const candidateType = await this.candidateTypeRepository.findOne({ where: { id: updateModeltestDto.candidateTypeId } });
      if (!candidateType) throw new NotFoundException('CandidateType not found');
      modelTest.candidateType = candidateType;
    }

    if (updateModeltestDto.subjectId !== undefined) {
      if (updateModeltestDto.subjectId === null) {
        modelTest.subject = null;
      } else {
        const subject = await this.subjectRepository.findOne({ where: { id: updateModeltestDto.subjectId } });
        if (!subject) throw new NotFoundException('Subject not found');
        modelTest.subject = subject;
      }
    }

    if (updateModeltestDto.name !== undefined) modelTest.name = updateModeltestDto.name;

    return this.modelTestRepository.save(modelTest);
  }

  async remove(id: string, userId: string) {
    const modelTest = await this.findOne(id, userId);
    return this.modelTestRepository.remove(modelTest);
  }
}
