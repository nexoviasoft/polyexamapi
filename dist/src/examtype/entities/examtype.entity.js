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
exports.ExamType = void 0;
const typeorm_1 = require("typeorm");
const subject_entity_js_1 = require("../../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../../modeltest/entities/modeltest.entity.js");
let ExamType = class ExamType {
    id;
    name;
    description;
    subjects;
    modelTests;
    createdAt;
    updatedAt;
};
exports.ExamType = ExamType;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ExamType.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], ExamType.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ExamType.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => subject_entity_js_1.Subject, (subject) => subject.examType),
    __metadata("design:type", Array)
], ExamType.prototype, "subjects", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => modeltest_entity_js_1.ModelTest, (modelTest) => modelTest.examType),
    __metadata("design:type", Array)
], ExamType.prototype, "modelTests", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ExamType.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ExamType.prototype, "updatedAt", void 0);
exports.ExamType = ExamType = __decorate([
    (0, typeorm_1.Entity)('exam_types')
], ExamType);
//# sourceMappingURL=examtype.entity.js.map