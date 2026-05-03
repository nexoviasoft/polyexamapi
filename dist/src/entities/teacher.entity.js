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
exports.Teacher = void 0;
const typeorm_1 = require("typeorm");
const user_entity_js_1 = require("./user.entity.js");
const question_bank_entity_js_1 = require("./question-bank.entity.js");
const question_entity_js_1 = require("./question.entity.js");
const exam_entity_js_1 = require("./exam.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const chapter_entity_js_1 = require("../chapter/entities/chapter.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
let Teacher = class Teacher {
    id;
    user;
    phone;
    education;
    platformName;
    location;
    photo;
    totalEarnings;
    isApproved;
    questionBanks;
    questions;
    exams;
    subjects;
    chapters;
    modelTests;
};
exports.Teacher = Teacher;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Teacher.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => user_entity_js_1.User),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", user_entity_js_1.User)
], Teacher.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Teacher.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Teacher.prototype, "education", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Teacher.prototype, "platformName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Teacher.prototype, "location", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Teacher.prototype, "photo", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'bigint', default: 0, transformer: {
            to: (value) => value,
            from: (value) => parseInt(value, 10),
        }
    }),
    __metadata("design:type", Number)
], Teacher.prototype, "totalEarnings", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Teacher.prototype, "isApproved", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => question_bank_entity_js_1.QuestionBank, (bank) => bank.teacher),
    __metadata("design:type", Array)
], Teacher.prototype, "questionBanks", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => question_entity_js_1.Question, (question) => question.teacher),
    __metadata("design:type", Array)
], Teacher.prototype, "questions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_entity_js_1.Exam, (exam) => exam.teacher),
    __metadata("design:type", Array)
], Teacher.prototype, "exams", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => subject_entity_js_1.Subject, (subject) => subject.teacher),
    __metadata("design:type", Array)
], Teacher.prototype, "subjects", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => chapter_entity_js_1.Chapter, (chapter) => chapter.teacher),
    __metadata("design:type", Array)
], Teacher.prototype, "chapters", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => modeltest_entity_js_1.ModelTest, (modelTest) => modelTest.teacher),
    __metadata("design:type", Array)
], Teacher.prototype, "modelTests", void 0);
exports.Teacher = Teacher = __decorate([
    (0, typeorm_1.Entity)()
], Teacher);
//# sourceMappingURL=teacher.entity.js.map