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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chapter = void 0;
const typeorm_1 = require("typeorm");
const subject_entity_js_1 = require("../../subject/entities/subject.entity.js");
const candidatetype_entity_js_1 = require("../../candidatetype/entities/candidatetype.entity.js");
const teacher_entity_js_1 = require("../../entities/teacher.entity.js");
const exam_entity_js_1 = require("../../entities/exam.entity.js");
let Chapter = class Chapter {
    id;
    name;
    subject;
    candidateType;
    teacher;
    exams;
    createdAt;
    updatedAt;
};
exports.Chapter = Chapter;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Chapter.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Chapter.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => subject_entity_js_1.Subject, (subject) => subject.chapters),
    __metadata("design:type", subject_entity_js_1.Subject)
], Chapter.prototype, "subject", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidatetype_entity_js_1.Candidatetype, (candidateType) => candidateType.chapters),
    __metadata("design:type", candidatetype_entity_js_1.Candidatetype)
], Chapter.prototype, "candidateType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => teacher_entity_js_1.Teacher, (teacher) => teacher.chapters),
    __metadata("design:type", teacher_entity_js_1.Teacher)
], Chapter.prototype, "teacher", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_entity_js_1.Exam, (exam) => exam.chapter),
    __metadata("design:type", Array)
], Chapter.prototype, "exams", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Chapter.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Chapter.prototype, "updatedAt", void 0);
exports.Chapter = Chapter = __decorate([
    (0, typeorm_1.Entity)('chapters')
], Chapter);
//# sourceMappingURL=chapter.entity.js.map