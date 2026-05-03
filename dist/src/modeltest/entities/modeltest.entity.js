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
exports.ModelTest = void 0;
const typeorm_1 = require("typeorm");
const examtype_entity_js_1 = require("../../examtype/entities/examtype.entity.js");
const candidatetype_entity_js_1 = require("../../candidatetype/entities/candidatetype.entity.js");
const subject_entity_js_1 = require("../../subject/entities/subject.entity.js");
const teacher_entity_js_1 = require("../../entities/teacher.entity.js");
const exam_entity_js_1 = require("../../entities/exam.entity.js");
let ModelTest = class ModelTest {
    id;
    name;
    price;
    isFree;
    isPublic;
    examType;
    candidateType;
    subject;
    teacher;
    exams;
    createdAt;
    updatedAt;
};
exports.ModelTest = ModelTest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ModelTest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ModelTest.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], ModelTest.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], ModelTest.prototype, "isFree", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], ModelTest.prototype, "isPublic", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => examtype_entity_js_1.ExamType, (examType) => examType.modelTests),
    __metadata("design:type", examtype_entity_js_1.ExamType)
], ModelTest.prototype, "examType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidatetype_entity_js_1.Candidatetype, (candidateType) => candidateType.modelTests),
    __metadata("design:type", candidatetype_entity_js_1.Candidatetype)
], ModelTest.prototype, "candidateType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => subject_entity_js_1.Subject, (subject) => subject.modelTests, { nullable: true }),
    __metadata("design:type", Object)
], ModelTest.prototype, "subject", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => teacher_entity_js_1.Teacher, (teacher) => teacher.modelTests),
    __metadata("design:type", teacher_entity_js_1.Teacher)
], ModelTest.prototype, "teacher", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_entity_js_1.Exam, (exam) => exam.modelTest),
    __metadata("design:type", Array)
], ModelTest.prototype, "exams", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ModelTest.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ModelTest.prototype, "updatedAt", void 0);
exports.ModelTest = ModelTest = __decorate([
    (0, typeorm_1.Entity)('model_tests')
], ModelTest);
//# sourceMappingURL=modeltest.entity.js.map