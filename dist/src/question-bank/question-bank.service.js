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
exports.QuestionBankService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const question_bank_entity_js_1 = require("../entities/question-bank.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
let QuestionBankService = class QuestionBankService {
    questionBankRepository;
    teacherRepository;
    subjectRepository;
    modelTestRepository;
    constructor(questionBankRepository, teacherRepository, subjectRepository, modelTestRepository) {
        this.questionBankRepository = questionBankRepository;
        this.teacherRepository = teacherRepository;
        this.subjectRepository = subjectRepository;
        this.modelTestRepository = modelTestRepository;
    }
    async create(dto, userId) {
        const teacher = await this.teacherRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher not found');
        if (!dto.subjectId && !dto.modelTestId) {
            throw new common_1.NotFoundException('Subject or Model Test is required');
        }
        if (dto.subjectId && dto.modelTestId) {
            throw new common_1.ForbiddenException('Select either Subject or Model Test');
        }
        let subject = null;
        let modelTest = null;
        if (dto.subjectId) {
            subject = await this.subjectRepository.findOne({
                where: { id: dto.subjectId },
                relations: ['teacher'],
            });
            if (!subject)
                throw new common_1.NotFoundException('Subject not found');
            if (subject.teacher.id !== teacher.id) {
                throw new common_1.ForbiddenException('You can only use your own subject');
            }
        }
        if (dto.modelTestId) {
            modelTest = await this.modelTestRepository.findOne({
                where: { id: dto.modelTestId },
                relations: ['teacher'],
            });
            if (!modelTest)
                throw new common_1.NotFoundException('Model Test not found');
            if (modelTest.teacher.id !== teacher.id) {
                throw new common_1.ForbiddenException('You can only use your own model test');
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
    async findMyBanks(userId) {
        const teacher = await this.teacherRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher not found');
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
    async findOne(id, userId) {
        const bank = await this.questionBankRepository.findOne({
            where: { id },
            relations: ['questions', 'questions.options', 'teacher', 'teacher.user', 'subject', 'modelTest'],
        });
        if (!bank)
            throw new common_1.NotFoundException('Question bank not found');
        return bank;
    }
    async update(id, dto, userId) {
        const bank = await this.questionBankRepository.findOne({
            where: { id },
            relations: ['teacher', 'teacher.user', 'subject', 'modelTest'],
        });
        if (!bank)
            throw new common_1.NotFoundException('Question bank not found');
        if (bank.teacher.user.id !== userId)
            throw new common_1.ForbiddenException('Not owner');
        Object.assign(bank, dto);
        return await this.questionBankRepository.save(bank);
    }
    async delete(id, userId) {
        const bank = await this.questionBankRepository.findOne({
            where: { id },
            relations: ['teacher', 'teacher.user', 'subject', 'modelTest'],
        });
        if (!bank)
            throw new common_1.NotFoundException('Question bank not found');
        if (bank.teacher.user.id !== userId)
            throw new common_1.ForbiddenException('Not owner');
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
};
exports.QuestionBankService = QuestionBankService;
exports.QuestionBankService = QuestionBankService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(question_bank_entity_js_1.QuestionBank)),
    __param(1, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __param(2, (0, typeorm_1.InjectRepository)(subject_entity_js_1.Subject)),
    __param(3, (0, typeorm_1.InjectRepository)(modeltest_entity_js_1.ModelTest)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], QuestionBankService);
//# sourceMappingURL=question-bank.service.js.map