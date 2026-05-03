"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubjectModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const subject_service_js_1 = require("./subject.service.js");
const subject_controller_js_1 = require("./subject.controller.js");
const subject_entity_js_1 = require("./entities/subject.entity.js");
const examtype_entity_js_1 = require("../examtype/entities/examtype.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_entity_js_1 = require("../entities/student.entity.js");
let SubjectModule = class SubjectModule {
};
exports.SubjectModule = SubjectModule;
exports.SubjectModule = SubjectModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([subject_entity_js_1.Subject, examtype_entity_js_1.ExamType, candidatetype_entity_js_1.Candidatetype, teacher_entity_js_1.Teacher, student_entity_js_1.Student])],
        controllers: [subject_controller_js_1.SubjectController],
        providers: [subject_service_js_1.SubjectService],
        exports: [subject_service_js_1.SubjectService],
    })
], SubjectModule);
//# sourceMappingURL=subject.module.js.map