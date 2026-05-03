import { PaymentService } from './payment.service.js';
import { RequestPaymentDto } from './dto/request-payment.dto.js';
import { RejectPaymentDto } from './dto/reject-payment.dto.js';
import { PaymentStatus } from '../entities/payment.entity.js';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    getInstructions(): {
        bkash: {
            number: string;
            type: string;
            instruction: string;
        };
        nagad: {
            number: string;
            type: string;
            instruction: string;
        };
    };
    requestPayment(dto: RequestPaymentDto, req: any): Promise<{
        message: string;
        paymentId: string;
        status: string;
        amount: number;
        amountInTaka: number;
        method: import("../entities/payment.entity.js").PaymentMethod;
    }>;
    getMyPayments(req: any): Promise<import("../entities/payment.entity.js").Payment[]>;
    getStudentStats(req: any): Promise<{
        purchasedSubjects: number;
        purchasedExams: number;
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
    getAllPayments(status?: PaymentStatus, method?: string, examId?: string): Promise<{
        items: import("../entities/payment.entity.js").Payment[];
        total: number;
    }>;
    approvePayment(paymentId: string, req: any): Promise<{
        message: string;
        paymentId: string;
        studentName: string;
        examTitle: string | null;
        subjectName: string | null;
        modelTestName: string | null;
        teacherEarned: number;
        platformEarned: number;
    }>;
    rejectPayment(paymentId: string, dto: RejectPaymentDto, req: any): Promise<{
        message: string;
        paymentId: string;
        reason: string;
    }>;
    getTeacherEarnings(req: any): Promise<{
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
}
