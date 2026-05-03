import { Repository } from 'typeorm';
import { Payment, PaymentStatus } from '../entities/payment.entity.js';
import { Student } from '../entities/student.entity.js';
import { Exam } from '../entities/exam.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
import { StudentExam } from '../entities/student-exam.entity.js';
import { RequestPaymentDto } from './dto/request-payment.dto.js';
import { RejectPaymentDto } from './dto/reject-payment.dto.js';
export declare class PaymentService {
    private paymentRepository;
    private studentRepository;
    private examRepository;
    private subjectRepository;
    private modelTestRepository;
    private teacherRepository;
    private studentExamRepository;
    constructor(paymentRepository: Repository<Payment>, studentRepository: Repository<Student>, examRepository: Repository<Exam>, subjectRepository: Repository<Subject>, modelTestRepository: Repository<ModelTest>, teacherRepository: Repository<Teacher>, studentExamRepository: Repository<StudentExam>);
    private calculateDiscountedAmount;
    private calculateExamSelectionTotal;
    requestPayment(dto: RequestPaymentDto, userId: string): Promise<{
        message: string;
        paymentId: string;
        status: string;
        amount: number;
        amountInTaka: number;
        method: import("../entities/payment.entity.js").PaymentMethod;
    }>;
    approvePayment(paymentId: string, adminUserId: string): Promise<{
        message: string;
        paymentId: string;
        studentName: string;
        examTitle: string | null;
        subjectName: string | null;
        modelTestName: string | null;
        teacherEarned: number;
        platformEarned: number;
    }>;
    rejectPayment(paymentId: string, dto: RejectPaymentDto, adminUserId: string): Promise<{
        message: string;
        paymentId: string;
        reason: string;
    }>;
    getPendingPayments(): Promise<{
        paymentId: string;
        studentName: string;
        studentEmail: string;
        examTitle: string | null;
        subjectName: string | null;
        modelTestName: string | null;
        teacherName: string | null;
        method: import("../entities/payment.entity.js").PaymentMethod;
        transactionId: string;
        senderNumber: string;
        totalAmount: number;
        amountInTaka: number;
        status: PaymentStatus;
        createdAt: Date;
    }[]>;
    getAllPayments(filters: {
        status?: PaymentStatus;
        method?: string;
        examId?: string;
    }): Promise<{
        items: Payment[];
        total: number;
    }>;
    getTeacherEarnings(userId: string): Promise<{
        totalEarningsInPaisa: number;
        totalEarningsInTaka: number;
        paymentHistory: {
            paymentId: string;
            examTitle: string;
            studentName: string;
            teacherAmount: number;
            amountInTaka: number;
            method: import("../entities/payment.entity.js").PaymentMethod;
            approvedAt: Date;
        }[];
    }>;
    getPlatformRevenue(): Promise<{
        totalRevenueInPaisa: number;
        totalRevenueInTaka: number;
        totalTransactions: number;
        successCount: number;
        pendingCount: number;
        failedCount: number;
    }>;
    getMyPayments(userId: string): Promise<Payment[]>;
    getStudentStats(userId: string): Promise<{
        purchasedSubjects: number;
        purchasedExams: number;
    }>;
}
