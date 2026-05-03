"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
const teacher_entity_1 = require("../entities/teacher.entity");
const student_entity_1 = require("../entities/student.entity");
const candidatetype_entity_1 = require("../candidatetype/entities/candidatetype.entity");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
let AuthService = class AuthService {
    usersRepository;
    teachersRepository;
    studentsRepository;
    candidateTypeRepository;
    jwtService;
    constructor(usersRepository, teachersRepository, studentsRepository, candidateTypeRepository, jwtService) {
        this.usersRepository = usersRepository;
        this.teachersRepository = teachersRepository;
        this.studentsRepository = studentsRepository;
        this.candidateTypeRepository = candidateTypeRepository;
        this.jwtService = jwtService;
    }
    async register(registerDto) {
        const existingUser = await this.usersRepository.findOne({ where: { email: registerDto.email } });
        if (existingUser) {
            throw new common_1.ConflictException('User with this email already exists');
        }
        const hashedPassword = await bcrypt.hash(registerDto.password, 10);
        const user = this.usersRepository.create({
            ...registerDto,
            password: hashedPassword,
        });
        const savedUser = await this.usersRepository.save(user);
        if (savedUser.role === user_entity_1.UserRole.TEACHER) {
            const teacher = this.teachersRepository.create({
                user: savedUser,
                phone: registerDto.phone,
                education: registerDto.education,
                platformName: registerDto.platformName,
                location: registerDto.location,
                photo: registerDto.photo,
                isApproved: false,
            });
            await this.teachersRepository.save(teacher);
            return {
                message: 'Registration successful. Your account is pending admin approval.',
                isPending: true,
            };
        }
        else if (savedUser.role === user_entity_1.UserRole.STUDENT) {
            let candidateTypes = [];
            if (registerDto.candidateTypes?.length) {
                candidateTypes = await this.candidateTypeRepository.find({
                    where: { id: (0, typeorm_2.In)(registerDto.candidateTypes) },
                });
            }
            const student = this.studentsRepository.create({
                user: savedUser,
                freeExamsRemaining: 1,
                phone: registerDto.phone,
                institute: registerDto.institute,
                department: registerDto.department,
                photo: registerDto.photo,
                candidateTypes,
            });
            await this.studentsRepository.save(student);
        }
        return this.generateTokens(savedUser);
    }
    async login(loginDto) {
        const user = await this.usersRepository.findOne({ where: { email: loginDto.email } });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Your account has been deactivated by admin.');
        }
        if (user.role === user_entity_1.UserRole.TEACHER) {
            const teacher = await this.teachersRepository.findOne({ where: { user: { id: user.id } } });
            if (teacher && !teacher.isApproved) {
                throw new common_1.UnauthorizedException('Your account is pending admin approval.');
            }
        }
        return this.generateTokens(user);
    }
    async generateTokens(user) {
        const payload = { sub: user.id, role: user.role };
        const accessToken = this.jwtService.sign(payload, { expiresIn: '1h' });
        const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
        const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
        user.refreshToken = hashedRefreshToken;
        await this.usersRepository.save(user);
        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
            accessToken,
            refreshToken,
        };
    }
    async getMyProfile(userId) {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const baseProfile = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        if (user.role === user_entity_1.UserRole.TEACHER) {
            const teacher = await this.teachersRepository.findOne({
                where: { user: { id: userId } },
            });
            return {
                ...baseProfile,
                teacher: teacher
                    ? {
                        id: teacher.id,
                        phone: teacher.phone,
                        education: teacher.education,
                        platformName: teacher.platformName,
                        location: teacher.location,
                        photo: teacher.photo,
                        isApproved: teacher.isApproved,
                    }
                    : null,
            };
        }
        if (user.role === user_entity_1.UserRole.STUDENT) {
            const student = await this.studentsRepository.findOne({
                where: { user: { id: userId } },
            });
            return {
                ...baseProfile,
                student: student
                    ? {
                        id: student.id,
                        phone: student.phone,
                        institute: student.institute,
                        department: student.department,
                        photo: student.photo,
                        freeExamsRemaining: student.freeExamsRemaining,
                    }
                    : null,
            };
        }
        return baseProfile;
    }
    async updateTeacherProfile(userId, dto) {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        if (user.role !== user_entity_1.UserRole.TEACHER)
            throw new common_1.ForbiddenException('Only teachers can update this profile');
        const teacher = await this.teachersRepository.findOne({
            where: { user: { id: userId } },
            relations: ['user'],
        });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher profile not found');
        if (dto.name !== undefined)
            teacher.user.name = dto.name;
        if (dto.phone !== undefined)
            teacher.phone = dto.phone;
        if (dto.education !== undefined)
            teacher.education = dto.education;
        if (dto.platformName !== undefined)
            teacher.platformName = dto.platformName;
        if (dto.location !== undefined)
            teacher.location = dto.location;
        if (dto.photo !== undefined)
            teacher.photo = dto.photo;
        await this.usersRepository.save(teacher.user);
        await this.teachersRepository.save(teacher);
        return this.getMyProfile(userId);
    }
    async updateStudentProfile(userId, dto) {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        if (user.role !== user_entity_1.UserRole.STUDENT)
            throw new common_1.ForbiddenException('Only students can update this profile');
        const student = await this.studentsRepository.findOne({
            where: { user: { id: userId } },
            relations: ['user'],
        });
        if (!student)
            throw new common_1.NotFoundException('Student profile not found');
        if (dto.name !== undefined)
            student.user.name = dto.name;
        if (dto.phone !== undefined)
            student.phone = dto.phone;
        if (dto.institute !== undefined)
            student.institute = dto.institute;
        if (dto.department !== undefined)
            student.department = dto.department;
        if (dto.photo !== undefined)
            student.photo = dto.photo;
        await this.usersRepository.save(student.user);
        await this.studentsRepository.save(student);
        return this.getMyProfile(userId);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(teacher_entity_1.Teacher)),
    __param(2, (0, typeorm_1.InjectRepository)(student_entity_1.Student)),
    __param(3, (0, typeorm_1.InjectRepository)(candidatetype_entity_1.Candidatetype)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map