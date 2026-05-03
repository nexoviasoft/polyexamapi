import { PaymentMethod } from '../../entities/payment.entity.js';
export declare class RequestPaymentDto {
    examId?: string;
    subjectId?: string;
    modelTestId?: string;
    selectedExamIds?: string[];
    method: PaymentMethod;
    transactionId: string;
    senderNumber: string;
    amount?: number;
}
