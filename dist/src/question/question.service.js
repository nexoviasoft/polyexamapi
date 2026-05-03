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
exports.QuestionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const question_entity_js_1 = require("../entities/question.entity.js");
const question_bank_entity_js_1 = require("../entities/question-bank.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const option_entity_js_1 = require("../entities/option.entity.js");
let QuestionService = class QuestionService {
    questionRepository;
    questionBankRepository;
    teacherRepository;
    optionRepository;
    constructor(questionRepository, questionBankRepository, teacherRepository, optionRepository) {
        this.questionRepository = questionRepository;
        this.questionBankRepository = questionBankRepository;
        this.teacherRepository = teacherRepository;
        this.optionRepository = optionRepository;
    }
    async create(dto, userId) {
        const teacher = await this.teacherRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher not found');
        const bank = await this.questionBankRepository.findOne({
            where: { id: dto.questionBankId },
            relations: ['teacher'],
        });
        if (!bank)
            throw new common_1.NotFoundException('Question bank not found');
        if (bank.teacher.id !== teacher.id)
            throw new common_1.ForbiddenException('Not owner of the bank');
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
    async findByBank(bankId, userId) {
        const teacher = await this.teacherRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher not found');
        const bank = await this.questionBankRepository.findOne({
            where: { id: bankId },
            relations: ['teacher'],
        });
        if (!bank)
            throw new common_1.NotFoundException('Question bank not found');
        if (bank.teacher.id !== teacher.id)
            throw new common_1.ForbiddenException('Not owner of the bank');
        return await this.questionRepository.find({
            where: { questionBank: { id: bankId } },
            relations: ['options'],
        });
    }
    async deleteQuestion(questionId, userId) {
        const question = await this.questionRepository.findOne({
            where: { id: questionId },
            relations: ['teacher', 'teacher.user'],
        });
        if (!question)
            throw new common_1.NotFoundException('Question not found');
        if (question.teacher.user.id !== userId)
            throw new common_1.ForbiddenException('Not owner of the question');
        await this.questionRepository.remove(question);
        return { success: true };
    }
    async updateQuestion(questionId, dto, userId) {
        const teacher = await this.teacherRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher not found');
        const question = await this.questionRepository.findOne({
            where: { id: questionId },
            relations: ['teacher', 'options'],
        });
        if (!question)
            throw new common_1.NotFoundException('Question not found');
        if (question.teacher.id !== teacher.id)
            throw new common_1.ForbiddenException('Not owner of the question');
        if (dto.text !== undefined)
            question.text = dto.text;
        if (dto.solutionText !== undefined)
            question.solutionText = dto.solutionText;
        if (dto.solutionImage !== undefined)
            question.solutionImage = dto.solutionImage;
        if (dto.options) {
            await this.optionRepository.delete({ question: { id: question.id } });
            question.options = dto.options.map((opt) => this.optionRepository.create({
                text: opt.text,
                isCorrect: opt.isCorrect,
                question,
            }));
        }
        return this.questionRepository.save(question);
    }
};
exports.QuestionService = QuestionService;
exports.QuestionService = QuestionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(question_entity_js_1.Question)),
    __param(1, (0, typeorm_1.InjectRepository)(question_bank_entity_js_1.QuestionBank)),
    __param(2, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __param(3, (0, typeorm_1.InjectRepository)(option_entity_js_1.Option)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], QuestionService);
//# sourceMappingURL=question.service.js.map