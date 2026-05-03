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
exports.Subject = void 0;
const typeorm_1 = require("typeorm");
const examtype_entity_js_1 = require("../../examtype/entities/examtype.entity.js");
const candidatetype_entity_js_1 = require("../../candidatetype/entities/candidatetype.entity.js");
const teacher_entity_js_1 = require("../../entities/teacher.entity.js");
const chapter_entity_js_1 = require("../../chapter/entities/chapter.entity.js");
const modeltest_entity_js_1 = require("../../modeltest/entities/modeltest.entity.js");
const exam_entity_js_1 = require("../../entities/exam.entity.js");
let Subject = class Subject {
    id;
    name;
    price;
    isFree;
    isPublic;
    examType;
    candidateType;
    teacher;
    chapters;
    modelTests;
    exams;
    createdAt;
    updatedAt;
};
exports.Subject = Subject;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Subject.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Subject.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Subject.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], Subject.prototype, "isFree", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Subject.prototype, "isPublic", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => examtype_entity_js_1.ExamType, (examType) => examType.subjects),
    __metadata("design:type", examtype_entity_js_1.ExamType)
], Subject.prototype, "examType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidatetype_entity_js_1.Candidatetype, (candidateType) => candidateType.subjects),
    __metadata("design:type", candidatetype_entity_js_1.Candidatetype)
], Subject.prototype, "candidateType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => teacher_entity_js_1.Teacher, (teacher) => teacher.subjects),
    __metadata("design:type", teacher_entity_js_1.Teacher)
], Subject.prototype, "teacher", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => chapter_entity_js_1.Chapter, (chapter) => chapter.subject),
    __metadata("design:type", Array)
], Subject.prototype, "chapters", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => modeltest_entity_js_1.ModelTest, (modelTest) => modelTest.subject),
    __metadata("design:type", Array)
], Subject.prototype, "modelTests", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_entity_js_1.Exam, (exam) => exam.subject),
    __metadata("design:type", Array)
], Subject.prototype, "exams", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Subject.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Subject.prototype, "updatedAt", void 0);
exports.Subject = Subject = __decorate([
    (0, typeorm_1.Entity)('subjects')
], Subject);
//# sourceMappingURL=subject.entity.js.map