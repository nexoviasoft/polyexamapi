import { Repository } from 'typeorm';
import { Teacher } from '../entities/teacher.entity.js';
import { User } from '../entities/user.entity.js';
import { Payment } from '../entities/payment.entity.js';
export declare class AdminService {
    private readonly teacherRepository;
    private readonly userRepository;
    private readonly paymentRepository;
    constructor(teacherRepository: Repository<Teacher>, userRepository: Repository<User>, paymentRepository: Repository<Payment>);
    getPendingTeachers(): Promise<Teacher[]>;
    getApprovedTeachers(): Promise<Teacher[]>;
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
    getTeacherEarningsDetails(teacherId: string): Promise<{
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
    getUsers(): Promise<{
        id: string;
        name: string;
        email: string;
        role: import("../entities/user.entity.js").UserRole;
        createdAt: Date;
        isActive: boolean;
    }[]>;
    approveTeacher(teacherId: string): Promise<Teacher>;
    rejectTeacher(teacherId: string): Promise<{
        message: string;
    }>;
    activateUser(userId: string): Promise<{
        message: string;
    }>;
    deactivateUser(userId: string): Promise<{
        message: string;
    }>;
}
