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
exports.ModeltestService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const modeltest_entity_js_1 = require("./entities/modeltest.entity.js");
const examtype_entity_js_1 = require("../examtype/entities/examtype.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_entity_js_1 = require("../entities/student.entity.js");
let ModeltestService = class ModeltestService {
    modelTestRepository;
    examTypeRepository;
    candidateTypeRepository;
    subjectRepository;
    teacherRepository;
    studentRepository;
    constructor(modelTestRepository, examTypeRepository, candidateTypeRepository, subjectRepository, teacherRepository, studentRepository) {
        this.modelTestRepository = modelTestRepository;
        this.examTypeRepository = examTypeRepository;
        this.candidateTypeRepository = candidateTypeRepository;
        this.subjectRepository = subjectRepository;
        this.teacherRepository = teacherRepository;
        this.studentRepository = studentRepository;
    }
    async create(createModeltestDto, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        const examType = await this.examTypeRepository.findOne({ where: { id: createModeltestDto.examTypeId } });
        if (!examType) {
            throw new common_1.NotFoundException('ExamType not found');
        }
        const candidateType = await this.candidateTypeRepository.findOne({ where: { id: createModeltestDto.candidateTypeId } });
        if (!candidateType) {
            throw new common_1.NotFoundException('CandidateType not found');
        }
        let subject = null;
        if (createModeltestDto.subjectId) {
            subject = await this.subjectRepository.findOne({ where: { id: createModeltestDto.subjectId } });
            if (!subject)
                throw new common_1.NotFoundException('Subject not found');
        }
        const modelTest = this.modelTestRepository.create({
            ...createModeltestDto,
            isFree: createModeltestDto.isFree ?? true,
            price: createModeltestDto.isFree ? 0 : createModeltestDto.price || 0,
            isPublic: createModeltestDto.isPublic ?? false,
            examType,
            candidateType,
            subject,
            teacher,
        });
        return this.modelTestRepository.save(modelTest);
    }
    async findAll(userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        return this.modelTestRepository.find({
            where: { teacher: { id: teacher.id } },
            relations: ['examType', 'candidateType', 'subject'],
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
        console.log('Fetching ModelTests for student:', userId, 'with CandidateTypes:', candidateTypeIds);
        if (candidateTypeIds.length === 0) {
            return [];
        }
        return this.modelTestRepository.createQueryBuilder('modelTest')
            .leftJoinAndSelect('modelTest.examType', 'examType')
            .leftJoinAndSelect('modelTest.teacher', 'teacher')
            .leftJoinAndSelect('teacher.user', 'user')
            .leftJoinAndSelect('modelTest.candidateType', 'candidateType')
            .leftJoinAndSelect('modelTest.subject', 'subject')
            .leftJoinAndSelect('modelTest.exams', 'exams')
            .where('modelTest.candidateType IN (:...candidateTypeIds)', { candidateTypeIds })
            .andWhere('modelTest.isPublic = :isPublic', { isPublic: true })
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
        const modelTest = await this.modelTestRepository.findOne({
            where: { id },
            relations: ['examType', 'candidateType', 'teacher', 'teacher.user', 'subject', 'exams'],
        });
        if (!modelTest)
            throw new common_1.NotFoundException('Model test not found');
        if (!candidateTypeIds.includes(modelTest.candidateType?.id)) {
            throw new common_1.ForbiddenException('This model test is not available for your candidate type');
        }
        if (!modelTest.isPublic) {
            throw new common_1.ForbiddenException('This model test is not public yet');
        }
        modelTest.exams = (modelTest.exams || []).filter((exam) => exam.status === 'published');
        return modelTest;
    }
    async findOne(id, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        const modelTest = await this.modelTestRepository.findOne({
            where: { id },
            relations: ['examType', 'candidateType', 'subject', 'teacher'],
        });
        if (!modelTest) {
            throw new common_1.NotFoundException(`ModelTest with ID ${id} not found`);
        }
        if (modelTest.teacher.id !== teacher.id) {
            throw new common_1.ForbiddenException('You can only access your own model tests');
        }
        return modelTest;
    }
    async update(id, updateModeltestDto, userId) {
        const modelTest = await this.findOne(id, userId);
        if (updateModeltestDto.examTypeId) {
            const examType = await this.examTypeRepository.findOne({ where: { id: updateModeltestDto.examTypeId } });
            if (!examType)
                throw new common_1.NotFoundException('ExamType not found');
            modelTest.examType = examType;
        }
        if (updateModeltestDto.candidateTypeId) {
            const candidateType = await this.candidateTypeRepository.findOne({ where: { id: updateModeltestDto.candidateTypeId } });
            if (!candidateType)
                throw new common_1.NotFoundException('CandidateType not found');
            modelTest.candidateType = candidateType;
        }
        if (updateModeltestDto.subjectId !== undefined) {
            if (updateModeltestDto.subjectId === null) {
                modelTest.subject = null;
            }
            else {
                const subject = await this.subjectRepository.findOne({ where: { id: updateModeltestDto.subjectId } });
                if (!subject)
                    throw new common_1.NotFoundException('Subject not found');
                modelTest.subject = subject;
            }
        }
        if (updateModeltestDto.name !== undefined)
            modelTest.name = updateModeltestDto.name;
        if (updateModeltestDto.price !== undefined)
            modelTest.price = updateModeltestDto.price;
        if (updateModeltestDto.isFree !== undefined)
            modelTest.isFree = updateModeltestDto.isFree;
        if (updateModeltestDto.isPublic !== undefined)
            modelTest.isPublic = updateModeltestDto.isPublic;
        return this.modelTestRepository.save(modelTest);
    }
    async remove(id, userId) {
        const modelTest = await this.findOne(id, userId);
        return this.modelTestRepository.remove(modelTest);
    }
};
exports.ModeltestService = ModeltestService;
exports.ModeltestService = ModeltestService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(modeltest_entity_js_1.ModelTest)),
    __param(1, (0, typeorm_1.InjectRepository)(examtype_entity_js_1.ExamType)),
    __param(2, (0, typeorm_1.InjectRepository)(candidatetype_entity_js_1.Candidatetype)),
    __param(3, (0, typeorm_1.InjectRepository)(subject_entity_js_1.Subject)),
    __param(4, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __param(5, (0, typeorm_1.InjectRepository)(student_entity_js_1.Student)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ModeltestService);
//# sourceMappingURL=modeltest.service.js.map