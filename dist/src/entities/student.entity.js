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
exports.Student = void 0;
const typeorm_1 = require("typeorm");
const user_entity_js_1 = require("./user.entity.js");
const student_exam_entity_js_1 = require("./student-exam.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
let Student = class Student {
    id;
    user;
    phone;
    institute;
    department;
    photo;
    freeExamsRemaining;
    exams;
    candidateTypes;
};
exports.Student = Student;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Student.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => user_entity_js_1.User),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", user_entity_js_1.User)
], Student.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Student.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Student.prototype, "institute", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Student.prototype, "department", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Student.prototype, "photo", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 1 }),
    __metadata("design:type", Number)
], Student.prototype, "freeExamsRemaining", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => student_exam_entity_js_1.StudentExam, (se) => se.student),
    __metadata("design:type", Array)
], Student.prototype, "exams", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => candidatetype_entity_js_1.Candidatetype, (candidateType) => candidateType.students),
    (0, typeorm_1.JoinTable)({ name: 'student_candidate_types' }),
    __metadata("design:type", Array)
], Student.prototype, "candidateTypes", void 0);
exports.Student = Student = __decorate([
    (0, typeorm_1.Entity)()
], Student);
//# sourceMappingURL=student.entity.js.map