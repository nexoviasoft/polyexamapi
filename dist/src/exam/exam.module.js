"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const exam_entity_js_1 = require("../entities/exam.entity.js");
const exam_question_entity_js_1 = require("../entities/exam-question.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_exam_entity_js_1 = require("../entities/student-exam.entity.js");
const exam_service_js_1 = require("./exam.service.js");
const exam_controller_js_1 = require("./exam.controller.js");
const question_bank_entity_js_1 = require("../entities/question-bank.entity.js");
const question_entity_js_1 = require("../entities/question.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
let ExamModule = class ExamModule {
};
exports.ExamModule = ExamModule;
exports.ExamModule = ExamModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([exam_entity_js_1.Exam, exam_question_entity_js_1.ExamQuestion, teacher_entity_js_1.Teacher, student_exam_entity_js_1.StudentExam, question_bank_entity_js_1.QuestionBank, question_entity_js_1.Question, subject_entity_js_1.Subject, modeltest_entity_js_1.ModelTest]),
        ],
        providers: [exam_service_js_1.ExamService],
        controllers: [exam_controller_js_1.ExamController],
        exports: [exam_service_js_1.ExamService],
    })
], ExamModule);
//# sourceMappingURL=exam.module.js.map