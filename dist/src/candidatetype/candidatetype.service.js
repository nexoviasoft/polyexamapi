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
exports.CandidatetypeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const candidatetype_entity_1 = require("./entities/candidatetype.entity");
let CandidatetypeService = class CandidatetypeService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async create(createCandidatetypeDto) {
        const { name, description } = createCandidatetypeDto;
        const existing = await this.repo.findOne({ where: { name } });
        if (existing)
            throw new common_1.ConflictException(`Type "${name}" already exists`);
        const candidateType = this.repo.create({ name, description });
        return this.repo.save(candidateType);
    }
    async findAll() {
        return this.repo.find();
    }
    async findOne(id) {
        const candidateType = await this.repo.findOne({ where: { id } });
        if (!candidateType)
            throw new common_1.NotFoundException('Candidate Type not found');
        return candidateType;
    }
    async update(id, updateCandidatetypeDto) {
        const candidateType = await this.findOne(id);
        const { name, description } = updateCandidatetypeDto;
        if (name && name !== candidateType.name) {
            const exists = await this.repo.findOne({ where: { name } });
            if (exists)
                throw new common_1.ConflictException(`Type "${name}" already exists`);
            candidateType.name = name;
        }
        if (description !== undefined) {
            candidateType.description = description;
        }
        return this.repo.save(candidateType);
    }
    async remove(id) {
        const candidateType = await this.findOne(id);
        return this.repo.remove(candidateType);
    }
};
exports.CandidatetypeService = CandidatetypeService;
exports.CandidatetypeService = CandidatetypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(candidatetype_entity_1.Candidatetype)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CandidatetypeService);
//# sourceMappingURL=candidatetype.service.js.map