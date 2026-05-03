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
exports.StudentExamController = void 0;
const common_1 = require("@nestjs/common");
const student_exam_service_js_1 = require("./student-exam.service.js");
const start_exam_dto_js_1 = require("./dto/start-exam.dto.js");
const submit_exam_dto_js_1 = require("./dto/submit-exam.dto.js");
const jwt_auth_guard_js_1 = require("../auth/guards/jwt-auth.guard.js");
const roles_guard_js_1 = require("../auth/guards/roles.guard.js");
const roles_decorator_js_1 = require("../auth/decorators/roles.decorator.js");
const user_entity_js_1 = require("../entities/user.entity.js");
let StudentExamController = class StudentExamController {
    studentExamService;
    constructor(studentExamService) {
        this.studentExamService = studentExamService;
    }
    async startExam(dto, req) {
        return this.studentExamService.startExam(dto.examId, req.user.id);
    }
    async submitExam(dto, req) {
        return this.studentExamService.submitExam(dto, req.user.id);
    }
    async getHistory(req) {
        return this.studentExamService.getMyExamHistory(req.user.id);
    }
    async getResult(studentExamId, req) {
        return this.studentExamService.getExamResult(studentExamId, req.user.id);
    }
    async getSession(studentExamId, req) {
        return this.studentExamService.getExamSession(studentExamId, req.user.id);
    }
    async getLeaderboard(examId) {
        return this.studentExamService.getLeaderboard(examId);
    }
    async getSubjectLeaderboard(subjectId) {
        return this.studentExamService.getSubjectLeaderboard(subjectId);
    }
    async getModelTestLeaderboard(modelTestId) {
        return this.studentExamService.getModelTestLeaderboard(modelTestId);
    }
    async getSubjectAnalytics(subjectId, req) {
        return this.studentExamService.getSubjectAnalytics(subjectId, req.user.id);
    }
    async getModelTestAnalytics(modelTestId, req) {
        return this.studentExamService.getModelTestAnalytics(modelTestId, req.user.id);
    }
};
exports.StudentExamController = StudentExamController;
__decorate([
    (0, common_1.Post)('start'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [start_exam_dto_js_1.StartExamDto, Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "startExam", null);
__decorate([
    (0, common_1.Post)('submit'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [submit_exam_dto_js_1.SubmitExamDto, Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "submitExam", null);
__decorate([
    (0, common_1.Get)('history'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getHistory", null);
__decorate([
    (0, common_1.Get)('result/:studentExamId'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Param)('studentExamId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getResult", null);
__decorate([
    (0, common_1.Get)('session/:studentExamId'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Param)('studentExamId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getSession", null);
__decorate([
    (0, common_1.Get)('leaderboard/:examId'),
    __param(0, (0, common_1.Param)('examId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getLeaderboard", null);
__decorate([
    (0, common_1.Get)('leaderboard/subject/:subjectId'),
    __param(0, (0, common_1.Param)('subjectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getSubjectLeaderboard", null);
__decorate([
    (0, common_1.Get)('leaderboard/modeltest/:modelTestId'),
    __param(0, (0, common_1.Param)('modelTestId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getModelTestLeaderboard", null);
__decorate([
    (0, common_1.Get)('analytics/subject/:subjectId'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Param)('subjectId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getSubjectAnalytics", null);
__decorate([
    (0, common_1.Get)('analytics/modeltest/:modelTestId'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Param)('modelTestId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], StudentExamController.prototype, "getModelTestAnalytics", null);
exports.StudentExamController = StudentExamController = __decorate([
    (0, common_1.Controller)('student-exams'),
    __metadata("design:paramtypes", [student_exam_service_js_1.StudentExamService])
], StudentExamController);
//# sourceMappingURL=student-exam.controller.js.map