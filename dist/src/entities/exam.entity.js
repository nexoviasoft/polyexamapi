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
exports.Exam = exports.ExamStatus = void 0;
const typeorm_1 = require("typeorm");
const teacher_entity_js_1 = require("./teacher.entity.js");
const exam_question_entity_js_1 = require("./exam-question.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const chapter_entity_js_1 = require("../chapter/entities/chapter.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
var ExamStatus;
(function (ExamStatus) {
    ExamStatus["DRAFT"] = "draft";
    ExamStatus["PUBLISHED"] = "published";
})(ExamStatus || (exports.ExamStatus = ExamStatus = {}));
let Exam = class Exam {
    id;
    title;
    description;
    status;
    price;
    isFree;
    totalQuestions;
    durationMinutes;
    passMark;
    teacher;
    examQuestions;
    subject;
    chapter;
    modelTest;
    createdAt;
};
exports.Exam = Exam;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Exam.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Exam.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Exam.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ExamStatus,
        default: ExamStatus.DRAFT,
    }),
    __metadata("design:type", String)
], Exam.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Exam.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], Exam.prototype, "isFree", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Exam.prototype, "totalQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 20 }),
    __metadata("design:type", Number)
], Exam.prototype, "durationMinutes", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Exam.prototype, "passMark", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => teacher_entity_js_1.Teacher, (teacher) => teacher.exams),
    __metadata("design:type", teacher_entity_js_1.Teacher)
], Exam.prototype, "teacher", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_question_entity_js_1.ExamQuestion, (eq) => eq.exam, { cascade: true }),
    __metadata("design:type", Array)
], Exam.prototype, "examQuestions", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => subject_entity_js_1.Subject, (subject) => subject.exams, { nullable: true }),
    __metadata("design:type", subject_entity_js_1.Subject)
], Exam.prototype, "subject", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => chapter_entity_js_1.Chapter, (chapter) => chapter.exams, { nullable: true }),
    __metadata("design:type", chapter_entity_js_1.Chapter)
], Exam.prototype, "chapter", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => modeltest_entity_js_1.ModelTest, (modelTest) => modelTest.exams, { nullable: true }),
    __metadata("design:type", modeltest_entity_js_1.ModelTest)
], Exam.prototype, "modelTest", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Exam.prototype, "createdAt", void 0);
exports.Exam = Exam = __decorate([
    (0, typeorm_1.Entity)()
], Exam);
//# sourceMappingURL=exam.entity.js.map