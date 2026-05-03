import { AdminService } from './admin.service.js';
import { UserRole } from '../entities/user.entity.js';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getUsers(): Promise<{
        id: string;
        name: string;
        email: string;
        role: UserRole;
        createdAt: Date;
        isActive: boolean;
    }[]>;
    getPendingTeachers(): Promise<import("../entities/teacher.entity.js").Teacher[]>;
    getApprovedTeachers(): Promise<import("../entities/teacher.entity.js").Teacher[]>;
    getTeacherEarningsOverview(): Promise<{
        teacherId: string;
        name: string;
        email: string;
        phone: string;
        platformName: string;
        totalEarningsInPaisa: number;
        totalEarningsInTaka: number;
        successPayments: number;
        lastApprovedAt: any;
    }[]>;
    getTeacherEarningsDetails(id: string): Promise<{
        teacher: {
            teacherId: string;
            name: string;
            email: string;
            phone: string;
            platformName: string;
            totalEarningsInPaisa: number;
            totalEarningsInTaka: number;
        };
        successPayments: number;
        paymentHistory: {
            paymentId: string;
            approvedAt: Date;
            studentName: string;
            examTitle: string;
            totalAmountInTaka: number;
            teacherAmountInTaka: number;
            platformAmountInTaka: number;
            method: import("../entities/payment.entity.js").PaymentMethod;
        }[];
    }>;
    approveTeacher(id: string): Promise<import("../entities/teacher.entity.js").Teacher>;
    rejectTeacher(id: string): Promise<{
        message: string;
    }>;
    activateUser(id: string): Promise<{
        message: string;
    }>;
    deactivateUser(id: string): Promise<{
        message: string;
    }>;
}
