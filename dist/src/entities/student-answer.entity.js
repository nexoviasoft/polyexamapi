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
exports.StudentAnswer = void 0;
const typeorm_1 = require("typeorm");
const student_exam_entity_js_1 = require("./student-exam.entity.js");
const question_entity_js_1 = require("./question.entity.js");
const option_entity_js_1 = require("./option.entity.js");
let StudentAnswer = class StudentAnswer {
    id;
    studentExam;
    question;
    selectedOption;
    isCorrect;
};
exports.StudentAnswer = StudentAnswer;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], StudentAnswer.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_exam_entity_js_1.StudentExam, (se) => se.answers, { onDelete: 'CASCADE' }),
    __metadata("design:type", student_exam_entity_js_1.StudentExam)
], StudentAnswer.prototype, "studentExam", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => question_entity_js_1.Question),
    __metadata("design:type", question_entity_js_1.Question)
], StudentAnswer.prototype, "question", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => option_entity_js_1.Option),
    __metadata("design:type", option_entity_js_1.Option)
], StudentAnswer.prototype, "selectedOption", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], StudentAnswer.prototype, "isCorrect", void 0);
exports.StudentAnswer = StudentAnswer = __decorate([
    (0, typeorm_1.Entity)()
], StudentAnswer);
//# sourceMappingURL=student-answer.entity.js.map