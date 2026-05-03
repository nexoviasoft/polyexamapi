"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionBankModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const question_bank_service_js_1 = require("./question-bank.service.js");
const question_bank_controller_js_1 = require("./question-bank.controller.js");
const question_bank_entity_js_1 = require("../entities/question-bank.entity.js");
const question_entity_js_1 = require("../entities/question.entity.js");
const option_entity_js_1 = require("../entities/option.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
let QuestionBankModule = class QuestionBankModule {
};
exports.QuestionBankModule = QuestionBankModule;
exports.QuestionBankModule = QuestionBankModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([question_bank_entity_js_1.QuestionBank, question_entity_js_1.Question, option_entity_js_1.Option, teacher_entity_js_1.Teacher, subject_entity_js_1.Subject, modeltest_entity_js_1.ModelTest])],
        controllers: [question_bank_controller_js_1.QuestionBankController],
        providers: [question_bank_service_js_1.QuestionBankService],
        exports: [question_bank_service_js_1.QuestionBankService],
    })
], QuestionBankModule);
//# sourceMappingURL=question-bank.module.js.map