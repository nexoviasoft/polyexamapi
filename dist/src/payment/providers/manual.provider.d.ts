import { IPaymentProvider } from './payment-provider.interface.js';
export declare class ManualProvider implements IPaymentProvider {
    createPayment(data: any): Promise<any>;
    verifyPayment(transactionId: string): Promise<boolean>;
}
