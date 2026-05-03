"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubjectService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const subject_entity_js_1 = require("./entities/subject.entity.js");
const examtype_entity_js_1 = require("../examtype/entities/examtype.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_entity_js_1 = require("../entities/student.entity.js");
let SubjectService = class SubjectService {
    subjectRepository;
    examTypeRepository;
    candidateTypeRepository;
    teacherRepository;
    studentRepository;
    constructor(subjectRepository, examTypeRepository, candidateTypeRepository, teacherRepository, studentRepository) {
        this.subjectRepository = subjectRepository;
        this.examTypeRepository = examTypeRepository;
        this.candidateTypeRepository = candidateTypeRepository;
        this.teacherRepository = teacherRepository;
        this.studentRepository = studentRepository;
    }
    async create(createSubjectDto, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        const examType = await this.examTypeRepository.findOne({ where: { id: createSubjectDto.examTypeId } });
        if (!examType) {
            throw new common_1.NotFoundException('ExamType not found');
        }
        const candidateType = await this.candidateTypeRepository.findOne({ where: { id: createSubjectDto.candidateTypeId } });
        if (!candidateType) {
            throw new common_1.NotFoundException('CandidateType not found');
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
    async findAll(userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        return this.subjectRepository.find({
            where: { teacher: { id: teacher.id } },
            relations: ['examType', 'candidateType'],
        });
    }
    async findAllForStudent(userId) {
        const student = await this.studentRepository.findOne({
            where: { user: { id: userId } },
            relations: ['candidateTypes'],
        });
        if (!student)
            throw new common_1.NotFoundException('Student profile not found');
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
    async findOneForStudent(id, userId) {
        const student = await this.studentRepository.findOne({
            where: { user: { id: userId } },
            relations: ['candidateTypes'],
        });
        if (!student)
            throw new common_1.NotFoundException('Student profile not found');
        const candidateTypeIds = student.candidateTypes.map((ct) => ct.id);
        const subject = await this.subjectRepository.findOne({
            where: { id },
            relations: ['examType', 'candidateType', 'teacher', 'teacher.user', 'exams'],
        });
        if (!subject)
            throw new common_1.NotFoundException('Subject not found');
        if (!candidateTypeIds.includes(subject.candidateType?.id)) {
            throw new common_1.ForbiddenException('This subject is not available for your candidate type');
        }
        if (!subject.isPublic) {
            throw new common_1.ForbiddenException('This subject is not public yet');
        }
        subject.exams = (subject.exams || []).filter((exam) => exam.status === 'published');
        return subject;
    }
    async findOne(id, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        const subject = await this.subjectRepository.findOne({
            where: { id },
            relations: ['examType', 'candidateType', 'teacher'],
        });
        if (!subject) {
            throw new common_1.NotFoundException(`Subject with ID ${id} not found`);
        }
        if (subject.teacher.id !== teacher.id) {
            throw new common_1.ForbiddenException('You can only access your own subjects');
        }
        return subject;
    }
    async update(id, updateSubjectDto, userId) {
        const subject = await this.findOne(id, userId);
        if (updateSubjectDto.examTypeId) {
            const examType = await this.examTypeRepository.findOne({ where: { id: updateSubjectDto.examTypeId } });
            if (!examType)
                throw new common_1.NotFoundException('ExamType not found');
            subject.examType = examType;
        }
        if (updateSubjectDto.candidateTypeId) {
            const candidateType = await this.candidateTypeRepository.findOne({ where: { id: updateSubjectDto.candidateTypeId } });
            if (!candidateType)
                throw new common_1.NotFoundException('CandidateType not found');
            subject.candidateType = candidateType;
        }
        if (updateSubjectDto.name !== undefined)
            subject.name = updateSubjectDto.name;
        if (updateSubjectDto.price !== undefined)
            subject.price = updateSubjectDto.price;
        if (updateSubjectDto.isFree !== undefined)
            subject.isFree = updateSubjectDto.isFree;
        if (updateSubjectDto.isPublic !== undefined)
            subject.isPublic = updateSubjectDto.isPublic;
        return this.subjectRepository.save(subject);
    }
    async remove(id, userId) {
        const subject = await this.findOne(id, userId);
        return this.subjectRepository.remove(subject);
    }
};
exports.SubjectService = SubjectService;
exports.SubjectService = SubjectService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(subject_entity_js_1.Subject)),
    __param(1, (0, typeorm_1.InjectRepository)(examtype_entity_js_1.ExamType)),
    __param(2, (0, typeorm_1.InjectRepository)(candidatetype_entity_js_1.Candidatetype)),
    __param(3, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __param(4, (0, typeorm_1.InjectRepository)(student_entity_js_1.Student)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SubjectService);
//# sourceMappingURL=subject.service.js.map