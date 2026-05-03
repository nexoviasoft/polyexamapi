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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamController = void 0;
const common_1 = require("@nestjs/common");
const exam_service_js_1 = require("./exam.service.js");
const jwt_auth_guard_js_1 = require("../auth/guards/jwt-auth.guard.js");
const roles_guard_js_1 = require("../auth/guards/roles.guard.js");
const roles_decorator_js_1 = require("../auth/decorators/roles.decorator.js");
const user_entity_js_1 = require("../entities/user.entity.js");
const create_exam_dto_js_1 = require("./dto/create-exam.dto.js");
const update_exam_dto_js_1 = require("./dto/update-exam.dto.js");
let ExamController = class ExamController {
    examService;
    constructor(examService) {
        this.examService = examService;
    }
    createExam(dto, req) {
        return this.examService.createExam(dto, req.user.id);
    }
    getMyExams(req) {
        return this.examService.getMyExams(req.user.id);
    }
    getExamById(id, req) {
        return this.examService.getExamById(id, req.user.id);
    }
    updateExam(id, dto, req) {
        return this.examService.updateExam(id, dto, req.user.id);
    }
    publishExam(id, req) {
        return this.examService.publishExam(id, req.user.id);
    }
    async getAnalytics(id, req) {
        return this.examService.getExamAnalytics(id, req.user.id);
    }
};
exports.ExamController = ExamController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_exam_dto_js_1.CreateExamDto, Object]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "createExam", null);
__decorate([
    (0, common_1.Get)('my'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "getMyExams", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "getExamById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_exam_dto_js_1.UpdateExamDto, Object]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "updateExam", null);
__decorate([
    (0, common_1.Patch)(':id/publish'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "publishExam", null);
__decorate([
    (0, common_1.Get)(':id/analytics'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ExamController.prototype, "getAnalytics", null);
exports.ExamController = ExamController = __decorate([
    (0, common_1.Controller)('exams'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    __metadata("design:paramtypes", [exam_service_js_1.ExamService])
], ExamController);
//# sourceMappingURL=exam.controller.js.map