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
exports.Candidatetype = void 0;
const typeorm_1 = require("typeorm");
const student_entity_js_1 = require("../../entities/student.entity.js");
const subject_entity_js_1 = require("../../subject/entities/subject.entity.js");
const chapter_entity_js_1 = require("../../chapter/entities/chapter.entity.js");
const modeltest_entity_js_1 = require("../../modeltest/entities/modeltest.entity.js");
const typeorm_2 = require("typeorm");
let Candidatetype = class Candidatetype {
    id;
    name;
    description;
    students;
    subjects;
    chapters;
    modelTests;
};
exports.Candidatetype = Candidatetype;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Candidatetype.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], Candidatetype.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Candidatetype.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => student_entity_js_1.Student, (student) => student.candidateTypes),
    __metadata("design:type", Array)
], Candidatetype.prototype, "students", void 0);
__decorate([
    (0, typeorm_2.OneToMany)(() => subject_entity_js_1.Subject, (subject) => subject.candidateType),
    __metadata("design:type", Array)
], Candidatetype.prototype, "subjects", void 0);
__decorate([
    (0, typeorm_2.OneToMany)(() => chapter_entity_js_1.Chapter, (chapter) => chapter.candidateType),
    __metadata("design:type", Array)
], Candidatetype.prototype, "chapters", void 0);
__decorate([
    (0, typeorm_2.OneToMany)(() => modeltest_entity_js_1.ModelTest, (modelTest) => modelTest.candidateType),
    __metadata("design:type", Array)
], Candidatetype.prototype, "modelTests", void 0);
exports.Candidatetype = Candidatetype = __decorate([
    (0, typeorm_1.Entity)('candidate_types')
], Candidatetype);
//# sourceMappingURL=candidatetype.entity.js.map