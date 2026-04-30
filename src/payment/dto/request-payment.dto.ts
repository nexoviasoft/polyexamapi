import { IsUUID, IsNotEmpty, IsEnum, IsString, MinLength, Matches, IsInt, Min } from 'class-validator';
import { PaymentMethod } from '../../entities/payment.entity.js';

export class RequestPaymentDto {
  @IsUUID()
  @IsNotEmpty()
  examId: string;

  @IsEnum(PaymentMethod)
  method: PaymentMethod;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  transactionId: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^01[3-9]\d{8}$/, { message: 'Invalid Bangladesh mobile number' })
  senderNumber: string;

  @IsInt()
  @Min(1)
  amount: number; // in paisa
}
