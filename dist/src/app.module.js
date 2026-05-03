"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_js_1 = require("./app.controller.js");
const app_service_js_1 = require("./app.service.js");
const auth_module_js_1 = require("./auth/auth.module.js");
const question_bank_module_js_1 = require("./question-bank/question-bank.module.js");
const question_module_js_1 = require("./question/question.module.js");
const exam_module_js_1 = require("./exam/exam.module.js");
const student_exam_module_js_1 = require("./student-exam/student-exam.module.js");
const payment_module_js_1 = require("./payment/payment.module.js");
const candidatetype_module_1 = require("./candidatetype/candidatetype.module");
const examtype_module_1 = require("./examtype/examtype.module");
const subject_module_1 = require("./subject/subject.module");
const modeltest_module_1 = require("./modeltest/modeltest.module");
const admin_module_1 = require("./admin/admin.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                url: 'postgresql://neondb_owner:npg_1CpNPOV6sFIM@ep-restless-shape-a4u7tw4v-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: true,
            }),
            auth_module_js_1.AuthModule,
            question_bank_module_js_1.QuestionBankModule,
            question_module_js_1.QuestionModule,
            exam_module_js_1.ExamModule,
            student_exam_module_js_1.StudentExamModule,
            payment_module_js_1.PaymentModule,
            candidatetype_module_1.CandidatetypeModule,
            examtype_module_1.ExamtypeModule,
            subject_module_1.SubjectModule,
            modeltest_module_1.ModeltestModule,
            admin_module_1.AdminModule,
        ],
        controllers: [app_controller_js_1.AppController],
        providers: [app_service_js_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map