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
exports.ExamtypeController = void 0;
const common_1 = require("@nestjs/common");
const examtype_service_js_1 = require("./examtype.service.js");
const create_examtype_dto_js_1 = require("./dto/create-examtype.dto.js");
const update_examtype_dto_js_1 = require("./dto/update-examtype.dto.js");
const jwt_auth_guard_js_1 = require("../auth/guards/jwt-auth.guard.js");
const roles_guard_js_1 = require("../auth/guards/roles.guard.js");
const roles_decorator_js_1 = require("../auth/decorators/roles.decorator.js");
const user_entity_js_1 = require("../entities/user.entity.js");
let ExamtypeController = class ExamtypeController {
    examtypeService;
    constructor(examtypeService) {
        this.examtypeService = examtypeService;
    }
    create(createExamtypeDto) {
        return this.examtypeService.create(createExamtypeDto);
    }
    findAll() {
        return this.examtypeService.findAll();
    }
    findOne(id) {
        return this.examtypeService.findOne(id);
    }
    update(id, updateExamtypeDto) {
        return this.examtypeService.update(id, updateExamtypeDto);
    }
    remove(id) {
        return this.examtypeService.remove(id);
    }
};
exports.ExamtypeController = ExamtypeController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_examtype_dto_js_1.CreateExamtypeDto]),
    __metadata("design:returntype", void 0)
], ExamtypeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ExamtypeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ExamtypeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_examtype_dto_js_1.UpdateExamtypeDto]),
    __metadata("design:returntype", void 0)
], ExamtypeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ExamtypeController.prototype, "remove", null);
exports.ExamtypeController = ExamtypeController = __decorate([
    (0, common_1.Controller)('examtype'),
    __metadata("design:paramtypes", [examtype_service_js_1.ExamtypeService])
], ExamtypeController);
//# sourceMappingURL=examtype.controller.js.map