"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModeltestModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const modeltest_service_js_1 = require("./modeltest.service.js");
const modeltest_controller_js_1 = require("./modeltest.controller.js");
const modeltest_entity_js_1 = require("./entities/modeltest.entity.js");
const examtype_entity_js_1 = require("../examtype/entities/examtype.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_entity_js_1 = require("../entities/student.entity.js");
let ModeltestModule = class ModeltestModule {
};
exports.ModeltestModule = ModeltestModule;
exports.ModeltestModule = ModeltestModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([modeltest_entity_js_1.ModelTest, examtype_entity_js_1.ExamType, candidatetype_entity_js_1.Candidatetype, subject_entity_js_1.Subject, teacher_entity_js_1.Teacher, student_entity_js_1.Student])],
        controllers: [modeltest_controller_js_1.ModeltestController],
        providers: [modeltest_service_js_1.ModeltestService],
        exports: [modeltest_service_js_1.ModeltestService],
    })
], ModeltestModule);
//# sourceMappingURL=modeltest.module.js.map