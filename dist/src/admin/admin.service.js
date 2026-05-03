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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const user_entity_js_1 = require("../entities/user.entity.js");
const payment_entity_js_1 = require("../entities/payment.entity.js");
let AdminService = class AdminService {
    teacherRepository;
    userRepository;
    paymentRepository;
    constructor(teacherRepository, userRepository, paymentRepository) {
        this.teacherRepository = teacherRepository;
        this.userRepository = userRepository;
        this.paymentRepository = paymentRepository;
    }
    async getPendingTeachers() {
        return this.teacherRepository.find({
            where: { isApproved: false },
            relations: ['user'],
        });
    }
    async getApprovedTeachers() {
        return this.teacherRepository.find({
            where: { isApproved: true },
            relations: ['user'],
            order: { id: 'DESC' },
        });
    }
    async getTeacherEarningsOverview() {
        const approvedTeachers = await this.teacherRepository.find({
            where: { isApproved: true },
            relations: ['user'],
            order: { id: 'DESC' },
        });
        if (!approvedTeachers.length)
            return [];
        const statsRows = await this.paymentRepository
            .createQueryBuilder('payment')
            .select('payment.teacherId', 'teacherId')
            .addSelect('COUNT(*)', 'successPayments')
            .addSelect('MAX(payment.approvedAt)', 'lastApprovedAt')
            .where('payment.status = :status', { status: payment_entity_js_1.PaymentStatus.SUCCESS })
            .groupBy('payment.teacherId')
            .getRawMany();
        const statsMap = new Map(statsRows.map((row) => [
            row.teacherId,
            {
                successPayments: Number(row.successPayments || 0),
                lastApprovedAt: row.lastApprovedAt || null,
            },
        ]));
        return approvedTeachers.map((teacher) => {
            const stats = statsMap.get(teacher.id);
            const totalEarningsInPaisa = Number(teacher.totalEarnings || 0);
            return {
                teacherId: teacher.id,
                name: teacher.user?.name || 'N/A',
                email: teacher.user?.email || 'N/A',
                phone: teacher.phone,
                platformName: teacher.platformName,
                totalEarningsInPaisa,
                totalEarningsInTaka: totalEarningsInPaisa / 100,
                successPayments: stats?.successPayments || 0,
                lastApprovedAt: stats?.lastApprovedAt || null,
            };
        });
    }
    async getTeacherEarningsDetails(teacherId) {
        const teacher = await this.teacherRepository.findOne({
            where: { id: teacherId, isApproved: true },
            relations: ['user'],
        });
        if (!teacher) {
            throw new common_1.NotFoundException('Approved teacher not found');
        }
        const payments = await this.paymentRepository.find({
            where: { teacher: { id: teacherId }, status: payment_entity_js_1.PaymentStatus.SUCCESS },
            relations: ['exam', 'student', 'student.user'],
            order: { approvedAt: 'DESC' },
        });
        const totalEarningsInPaisa = Number(teacher.totalEarnings || 0);
        return {
            teacher: {
                teacherId: teacher.id,
                name: teacher.user?.name || 'N/A',
                email: teacher.user?.email || 'N/A',
                phone: teacher.phone,
                platformName: teacher.platformName,
                totalEarningsInPaisa,
                totalEarningsInTaka: totalEarningsInPaisa / 100,
            },
            successPayments: payments.length,
            paymentHistory: payments.map((payment) => ({
                paymentId: payment.id,
                approvedAt: payment.approvedAt,
                studentName: payment.student?.user?.name || 'N/A',
                examTitle: payment.exam?.title || 'N/A',
                totalAmountInTaka: (payment.totalAmount || 0) / 100,
                teacherAmountInTaka: (payment.teacherAmount || 0) / 100,
                platformAmountInTaka: (payment.platformAmount || 0) / 100,
                method: payment.method,
            })),
        };
    }
    async getUsers() {
        const users = await this.userRepository.find({
            order: { createdAt: 'DESC' },
        });
        return users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt,
            isActive: user.isActive,
        }));
    }
    async approveTeacher(teacherId) {
        const teacher = await this.teacherRepository.findOne({ where: { id: teacherId } });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher not found');
        }
        teacher.isApproved = true;
        return this.teacherRepository.save(teacher);
    }
    async rejectTeacher(teacherId) {
        const teacher = await this.teacherRepository.findOne({
            where: { id: teacherId },
            relations: ['user']
        });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher not found');
        }
        const userId = teacher.user.id;
        await this.teacherRepository.remove(teacher);
        await this.userRepository.delete({ id: userId });
        return { message: 'Teacher request rejected and account deleted.' };
    }
    async activateUser(userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        user.isActive = true;
        await this.userRepository.save(user);
        return { message: 'User activated successfully.' };
    }
    async deactivateUser(userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        user.isActive = false;
        await this.userRepository.save(user);
        return { message: 'User deactivated successfully.' };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_js_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(payment_entity_js_1.Payment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AdminService);
//# sourceMappingURL=admin.service.js.map