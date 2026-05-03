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
exports.StudentExam = exports.StudentExamStatus = void 0;
const typeorm_1 = require("typeorm");
const student_entity_js_1 = require("./student.entity.js");
const exam_entity_js_1 = require("./exam.entity.js");
const student_answer_entity_js_1 = require("./student-answer.entity.js");
var StudentExamStatus;
(function (StudentExamStatus) {
    StudentExamStatus["IN_PROGRESS"] = "in_progress";
    StudentExamStatus["COMPLETED"] = "completed";
})(StudentExamStatus || (exports.StudentExamStatus = StudentExamStatus = {}));
let StudentExam = class StudentExam {
    id;
    student;
    exam;
    status;
    score;
    totalQuestions;
    isPaid;
    timeTakenSeconds;
    answers;
    startedAt;
    completedAt;
};
exports.StudentExam = StudentExam;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], StudentExam.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_entity_js_1.Student, (student) => student.exams),
    __metadata("design:type", student_entity_js_1.Student)
], StudentExam.prototype, "student", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => exam_entity_js_1.Exam),
    __metadata("design:type", exam_entity_js_1.Exam)
], StudentExam.prototype, "exam", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: StudentExamStatus,
        default: StudentExamStatus.IN_PROGRESS,
    }),
    __metadata("design:type", String)
], StudentExam.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], StudentExam.prototype, "score", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], StudentExam.prototype, "totalQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], StudentExam.prototype, "isPaid", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], StudentExam.prototype, "timeTakenSeconds", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => student_answer_entity_js_1.StudentAnswer, (answer) => answer.studentExam, { cascade: true }),
    __metadata("design:type", Array)
], StudentExam.prototype, "answers", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], StudentExam.prototype, "startedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], StudentExam.prototype, "completedAt", void 0);
exports.StudentExam = StudentExam = __decorate([
    (0, typeorm_1.Entity)()
], StudentExam);
//# sourceMappingURL=student-exam.entity.js.map