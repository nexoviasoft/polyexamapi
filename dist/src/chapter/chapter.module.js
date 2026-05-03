"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChapterModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const chapter_service_js_1 = require("./chapter.service.js");
const chapter_controller_js_1 = require("./chapter.controller.js");
const chapter_entity_js_1 = require("./entities/chapter.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const candidatetype_entity_js_1 = require("../candidatetype/entities/candidatetype.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
let ChapterModule = class ChapterModule {
};
exports.ChapterModule = ChapterModule;
exports.ChapterModule = ChapterModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([chapter_entity_js_1.Chapter, subject_entity_js_1.Subject, candidatetype_entity_js_1.Candidatetype, teacher_entity_js_1.Teacher])],
        controllers: [chapter_controller_js_1.ChapterController],
        providers: [chapter_service_js_1.ChapterService],
        exports: [chapter_service_js_1.ChapterService],
    })
], ChapterModule);
//# sourceMappingURL=chapter.module.js.map