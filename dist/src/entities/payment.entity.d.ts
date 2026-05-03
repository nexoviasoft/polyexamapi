import { Student } from './student.entity.js';
import { Exam } from './exam.entity.js';
import { Teacher } from './teacher.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { ModelTest } from '../modeltest/entities/modeltest.entity.js';
export declare enum PaymentMethod {
    BKASH = "bkash",
    NAGAD = "nagad"
}
export declare enum PaymentProvider {
    MANUAL = "manual",
    GATEWAY = "gateway"
}
export declare enum PaymentStatus {
    PENDING = "pending",
    SUCCESS = "success",
    FAILED = "failed"
}
export declare class Payment {
    id: string;
    student: Student;
    exam: Exam;
    subject: Subject;
    modelTest: ModelTest;
    teacher: Teacher;
    method: PaymentMethod;
    provider: PaymentProvider;
    transactionId: string;
    senderNumber: string;
    totalAmount: number;
    teacherAmount: number;
    platformAmount: number;
    selectedExamIds: string[];
    status: PaymentStatus;
    rejectionReason: string;
    approvedBy: string;
    approvedAt: Date;
    createdAt: Date;
}
