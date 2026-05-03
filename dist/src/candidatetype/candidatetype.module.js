"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CandidatetypeModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const candidatetype_service_js_1 = require("./candidatetype.service.js");
const candidatetype_controller_js_1 = require("./candidatetype.controller.js");
const candidatetype_entity_js_1 = require("./entities/candidatetype.entity.js");
let CandidatetypeModule = class CandidatetypeModule {
};
exports.CandidatetypeModule = CandidatetypeModule;
exports.CandidatetypeModule = CandidatetypeModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([candidatetype_entity_js_1.Candidatetype])],
        controllers: [candidatetype_controller_js_1.CandidatetypeController],
        providers: [candidatetype_service_js_1.CandidatetypeService],
    })
], CandidatetypeModule);
//# sourceMappingURL=candidatetype.module.js.map