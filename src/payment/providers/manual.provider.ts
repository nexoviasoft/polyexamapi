import { IPaymentProvider } from './payment-provider.interface.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ManualProvider implements IPaymentProvider {
  async createPayment(data: any): Promise<any> {
    // For manual flow, we just save the payment as pending
    // The actual payment creation logic is handled in the service for now
    return {
      status: 'pending',
      provider: 'manual'
    };
  }

  async verifyPayment(transactionId: string): Promise<boolean> {
    // Manual payments must be verified by an admin, so this always returns false
    // automatically.
    return false;
  }
}
