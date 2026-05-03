"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const payment_service_js_1 = require("./payment.service.js");
const payment_controller_js_1 = require("./payment.controller.js");
const payment_entity_js_1 = require("../entities/payment.entity.js");
const student_entity_js_1 = require("../entities/student.entity.js");
const exam_entity_js_1 = require("../entities/exam.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_exam_entity_js_1 = require("../entities/student-exam.entity.js");
const user_entity_js_1 = require("../entities/user.entity.js");
const exam_question_entity_js_1 = require("../entities/exam-question.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
const manual_provider_js_1 = require("./providers/manual.provider.js");
let PaymentModule = class PaymentModule {
};
exports.PaymentModule = PaymentModule;
exports.PaymentModule = PaymentModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                payment_entity_js_1.Payment,
                student_entity_js_1.Student,
                exam_entity_js_1.Exam,
                teacher_entity_js_1.Teacher,
                student_exam_entity_js_1.StudentExam,
                user_entity_js_1.User,
                exam_question_entity_js_1.ExamQuestion,
                subject_entity_js_1.Subject,
                modeltest_entity_js_1.ModelTest,
            ]),
        ],
        controllers: [payment_controller_js_1.PaymentController],
        providers: [payment_service_js_1.PaymentService, manual_provider_js_1.ManualProvider],
        exports: [payment_service_js_1.PaymentService],
    })
], PaymentModule);
//# sourceMappingURL=payment.module.js.map