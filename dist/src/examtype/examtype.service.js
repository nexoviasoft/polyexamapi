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
exports.ExamtypeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const examtype_entity_js_1 = require("./entities/examtype.entity.js");
let ExamtypeService = class ExamtypeService {
    examTypeRepository;
    constructor(examTypeRepository) {
        this.examTypeRepository = examTypeRepository;
    }
    create(createExamtypeDto) {
        const newExamType = this.examTypeRepository.create(createExamtypeDto);
        return this.examTypeRepository.save(newExamType);
    }
    findAll() {
        return this.examTypeRepository.find();
    }
    async findOne(id) {
        const examType = await this.examTypeRepository.findOne({ where: { id } });
        if (!examType) {
            throw new common_1.NotFoundException(`ExamType with ID ${id} not found`);
        }
        return examType;
    }
    async update(id, updateExamtypeDto) {
        const examType = await this.findOne(id);
        this.examTypeRepository.merge(examType, updateExamtypeDto);
        return this.examTypeRepository.save(examType);
    }
    async remove(id) {
        const examType = await this.findOne(id);
        return this.examTypeRepository.remove(examType);
    }
};
exports.ExamtypeService = ExamtypeService;
exports.ExamtypeService = ExamtypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(examtype_entity_js_1.ExamType)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ExamtypeService);
//# sourceMappingURL=examtype.service.js.map