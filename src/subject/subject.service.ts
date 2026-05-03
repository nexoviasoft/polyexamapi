import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subject } from './entities/subject.entity.js';
import { CreateSubjectDto } from './dto/create-subject.dto.js';
import { UpdateSubjectDto } from './dto/update-subject.dto.js';
import { ExamType } from '../examtype/entities/examtype.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { Student } from '../entities/student.entity.js';

@Injectable()
export class SubjectService {
  constructor(
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(ExamType)
    private readonly examTypeRepository: Repository<ExamType>,
    @InjectRepository(Candidatetype)
    private readonly candidateTypeRepository: Repository<Candidatetype>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async create(createSubjectDto: CreateSubjectDto, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    const examType = await this.examTypeRepository.findOne({ where: { id: createSubjectDto.examTypeId } });
    if (!examType) {
      throw new NotFoundException('ExamType not found');
    }

    const candidateType = await this.candidateTypeRepository.findOne({ where: { id: createSubjectDto.candidateTypeId } });
    if (!candidateType) {
      throw new NotFoundException('CandidateType not found');
    }

    const subject = this.subjectRepository.create({
      ...createSubjectDto,
      examType,
      candidateType,
      teacher,
      isPublic: createSubjectDto.isPublic ?? false,
    });

    return this.subjectRepository.save(subject);
  }

  async findAll(userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    return this.subjectRepository.find({
      where: { teacher: { id: teacher.id } },
      relations: ['examType', 'candidateType'],
    });
  }

  async findAllForStudent(userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
      relations: ['candidateTypes'],
    });
    if (!student) throw new NotFoundException('Student profile not found');

    const candidateTypeIds = student.candidateTypes.map(ct => ct.id);
    console.log('Fetching Subjects for student:', userId, 'with CandidateTypes:', candidateTypeIds);

    if (candidateTypeIds.length === 0) {
      return [];
    }

    return this.subjectRepository.createQueryBuilder('subject')
      .leftJoinAndSelect('subject.examType', 'examType')
      .leftJoinAndSelect('subject.teacher', 'teacher')
      .leftJoinAndSelect('teacher.user', 'user')
      .leftJoinAndSelect('subject.candidateType', 'candidateType')
      .leftJoinAndSelect('subject.exams', 'exams')
      .where('subject.candidateType IN (:...candidateTypeIds)', { candidateTypeIds })
      .andWhere('subject.isPublic = :isPublic', { isPublic: true })
      .getMany();
  }

  async findOneForStudent(id: string, userId: string) {
    const student = await this.studentRepository.findOne({
      where: { user: { id: userId } },
      relations: ['candidateTypes'],
    });
    if (!student) throw new NotFoundException('Student profile not found');

    const candidateTypeIds = student.candidateTypes.map((ct) => ct.id);

    const subject = await this.subjectRepository.findOne({
      where: { id },
      relations: ['examType', 'candidateType', 'teacher', 'teacher.user', 'exams'],
    });

    if (!subject) throw new NotFoundException('Subject not found');
    if (!candidateTypeIds.includes(subject.candidateType?.id)) {
      throw new ForbiddenException('This subject is not available for your candidate type');
    }
    if (!subject.isPublic) {
      throw new ForbiddenException('This subject is not public yet');
    }

    subject.exams = (subject.exams || []).filter((exam) => exam.status === 'published');
    return subject;
  }

  async findOne(id: string, userId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
    if (!teacher) {
      throw new NotFoundException('Teacher profile not found for this user');
    }

    const subject = await this.subjectRepository.findOne({
      where: { id },
      relations: ['examType', 'candidateType', 'teacher'],
    });

    if (!subject) {
      throw new NotFoundException(`Subject with ID ${id} not found`);
    }

    if (subject.teacher.id !== teacher.id) {
      throw new ForbiddenException('You can only access your own subjects');
    }

    return subject;
  }

  async update(id: string, updateSubjectDto: UpdateSubjectDto, userId: string) {
    const subject = await this.findOne(id, userId);

    if (updateSubjectDto.examTypeId) {
      const examType = await this.examTypeRepository.findOne({ where: { id: updateSubjectDto.examTypeId } });
      if (!examType) throw new NotFoundException('ExamType not found');
      subject.examType = examType;
    }

    if (updateSubjectDto.candidateTypeId) {
      const candidateType = await this.candidateTypeRepository.findOne({ where: { id: updateSubjectDto.candidateTypeId } });
      if (!candidateType) throw new NotFoundException('CandidateType not found');
      subject.candidateType = candidateType;
    }

    if (updateSubjectDto.name !== undefined) subject.name = updateSubjectDto.name;
    if (updateSubjectDto.price !== undefined) subject.price = updateSubjectDto.price;
    if (updateSubjectDto.isFree !== undefined) subject.isFree = updateSubjectDto.isFree;
    if (updateSubjectDto.isPublic !== undefined) subject.isPublic = updateSubjectDto.isPublic;

    return this.subjectRepository.save(subject);
  }

  async remove(id: string, userId: string) {
    const subject = await this.findOne(id, userId);
    return this.subjectRepository.remove(subject);
  }
}
