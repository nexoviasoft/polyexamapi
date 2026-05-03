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
exports.ChapterService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const chapter_entity_js_1 = require("./entities/chapter.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
let ChapterService = class ChapterService {
    chapterRepository;
    subjectRepository;
    candidateTypeRepository;
    teacherRepository;
    constructor(chapterRepository, subjectRepository, candidateTypeRepository, teacherRepository) {
        this.chapterRepository = chapterRepository;
        this.subjectRepository = subjectRepository;
        this.candidateTypeRepository = candidateTypeRepository;
        this.teacherRepository = teacherRepository;
    }
    async create(createChapterDto, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        const subject = await this.subjectRepository.findOne({
            where: { id: createChapterDto.subjectId },
            relations: ['candidateType'],
        });
        if (!subject) {
            throw new common_1.NotFoundException('Subject not found');
        }
        let candidateType = subject.candidateType ?? null;
        if (createChapterDto.candidateTypeId) {
            candidateType = await this.candidateTypeRepository.findOne({ where: { id: createChapterDto.candidateTypeId } });
        }
        if (!candidateType) {
            throw new common_1.NotFoundException('CandidateType not found');
        }
        const chapter = this.chapterRepository.create({
            ...createChapterDto,
            subject,
            candidateType,
            teacher,
        });
        return this.chapterRepository.save(chapter);
    }
    async findAll(userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        return this.chapterRepository.find({
            where: { teacher: { id: teacher.id } },
            relations: ['subject', 'candidateType'],
        });
    }
    async findOne(id, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher profile not found for this user');
        }
        const chapter = await this.chapterRepository.findOne({
            where: { id },
            relations: ['subject', 'candidateType', 'teacher'],
        });
        if (!chapter) {
            throw new common_1.NotFoundException(`Chapter with ID ${id} not found`);
        }
        if (chapter.teacher.id !== teacher.id) {
            throw new common_1.ForbiddenException('You can only access your own chapters');
        }
        return chapter;
    }
    async update(id, updateChapterDto, userId) {
        const chapter = await this.findOne(id, userId);
        if (updateChapterDto.subjectId) {
            const subject = await this.subjectRepository.findOne({ where: { id: updateChapterDto.subjectId } });
            if (!subject)
                throw new common_1.NotFoundException('Subject not found');
            chapter.subject = subject;
        }
        if (updateChapterDto.candidateTypeId) {
            const candidateType = await this.candidateTypeRepository.findOne({ where: { id: updateChapterDto.candidateTypeId } });
            if (!candidateType)
                throw new common_1.NotFoundException('CandidateType not found');
            chapter.candidateType = candidateType;
        }
        if (updateChapterDto.name !== undefined)
            chapter.name = updateChapterDto.name;
        return this.chapterRepository.save(chapter);
    }
    async remove(id, userId) {
        const chapter = await this.findOne(id, userId);
        return this.chapterRepository.remove(chapter);
    }
};
exports.ChapterService = ChapterService;
exports.ChapterService = ChapterService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(chapter_entity_js_1.Chapter)),
    __param(1, (0, typeorm_1.InjectRepository)(subject_entity_js_1.Subject)),
    __param(2, (0, typeorm_1.InjectRepository)(candidatetype_entity_js_1.Candidatetype)),
    __param(3, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ChapterService);
//# sourceMappingURL=chapter.service.js.map