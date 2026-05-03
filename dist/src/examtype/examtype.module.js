"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamtypeModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const examtype_service_js_1 = require("./examtype.service.js");
const examtype_controller_js_1 = require("./examtype.controller.js");
const examtype_entity_js_1 = require("./entities/examtype.entity.js");
let ExamtypeModule = class ExamtypeModule {
};
exports.ExamtypeModule = ExamtypeModule;
exports.ExamtypeModule = ExamtypeModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([examtype_entity_js_1.ExamType])],
        controllers: [examtype_controller_js_1.ExamtypeController],
        providers: [examtype_service_js_1.ExamtypeService],
        exports: [examtype_service_js_1.ExamtypeService],
    })
], ExamtypeModule);
//# sourceMappingURL=examtype.module.js.map