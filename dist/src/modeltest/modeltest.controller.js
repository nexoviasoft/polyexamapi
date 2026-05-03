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
exports.ModeltestController = void 0;
const common_1 = require("@nestjs/common");
const modeltest_service_js_1 = require("./modeltest.service.js");
const create_modeltest_dto_js_1 = require("./dto/create-modeltest.dto.js");
const update_modeltest_dto_js_1 = require("./dto/update-modeltest.dto.js");
const jwt_auth_guard_js_1 = require("../auth/guards/jwt-auth.guard.js");
const roles_guard_js_1 = require("../auth/guards/roles.guard.js");
const roles_decorator_js_1 = require("../auth/decorators/roles.decorator.js");
const user_entity_js_1 = require("../entities/user.entity.js");
let ModeltestController = class ModeltestController {
    modeltestService;
    constructor(modeltestService) {
        this.modeltestService = modeltestService;
    }
    create(createModeltestDto, req) {
        return this.modeltestService.create(createModeltestDto, req.user.id);
    }
    findAll(req) {
        return this.modeltestService.findAll(req.user.id);
    }
    findAllForStudent(req) {
        return this.modeltestService.findAllForStudent(req.user.id);
    }
    findOneForStudent(id, req) {
        return this.modeltestService.findOneForStudent(id, req.user.id);
    }
    findOne(id, req) {
        return this.modeltestService.findOne(id, req.user.id);
    }
    update(id, updateModeltestDto, req) {
        return this.modeltestService.update(id, updateModeltestDto, req.user.id);
    }
    remove(id, req) {
        return this.modeltestService.remove(id, req.user.id);
    }
};
exports.ModeltestController = ModeltestController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_modeltest_dto_js_1.CreateModeltestDto, Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('student/my-modeltests'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "findAllForStudent", null);
__decorate([
    (0, common_1.Get)('student/:id'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.STUDENT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "findOneForStudent", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_modeltest_dto_js_1.UpdateModeltestDto, Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_js_1.Roles)(user_entity_js_1.UserRole.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ModeltestController.prototype, "remove", null);
exports.ModeltestController = ModeltestController = __decorate([
    (0, common_1.Controller)('modeltest'),
    (0, common_1.UseGuards)(jwt_auth_guard_js_1.JwtAuthGuard, roles_guard_js_1.RolesGuard),
    __metadata("design:paramtypes", [modeltest_service_js_1.ModeltestService])
], ModeltestController);
//# sourceMappingURL=modeltest.controller.js.map