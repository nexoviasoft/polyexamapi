"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentExamModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const student_exam_entity_js_1 = require("../entities/student-exam.entity.js");
const student_answer_entity_js_1 = require("../entities/student-answer.entity.js");
const payment_entity_js_1 = require("../entities/payment.entity.js");
const student_entity_js_1 = require("../entities/student.entity.js");
const exam_entity_js_1 = require("../entities/exam.entity.js");
const exam_question_entity_js_1 = require("../entities/exam-question.entity.js");
const question_entity_js_1 = require("../entities/question.entity.js");
const option_entity_js_1 = require("../entities/option.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_exam_service_js_1 = require("./student-exam.service.js");
const student_exam_controller_js_1 = require("./student-exam.controller.js");
let StudentExamModule = class StudentExamModule {
};
exports.StudentExamModule = StudentExamModule;
exports.StudentExamModule = StudentExamModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                student_exam_entity_js_1.StudentExam,
                student_answer_entity_js_1.StudentAnswer,
                payment_entity_js_1.Payment,
                student_entity_js_1.Student,
                exam_entity_js_1.Exam,
                exam_question_entity_js_1.ExamQuestion,
                question_entity_js_1.Question,
                option_entity_js_1.Option,
                teacher_entity_js_1.Teacher,
            ]),
        ],
        providers: [student_exam_service_js_1.StudentExamService],
        controllers: [student_exam_controller_js_1.StudentExamController],
        exports: [student_exam_service_js_1.StudentExamService],
    })
], StudentExamModule);
//# sourceMappingURL=student-exam.module.js.map