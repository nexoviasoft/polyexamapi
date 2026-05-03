export interface IPaymentProvider {
    createPayment(data: any): Promise<any>;
    verifyPayment(transactionId: string): Promise<boolean>;
}
