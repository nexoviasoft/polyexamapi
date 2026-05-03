import {
  IsUUID,
  IsNotEmpty,
  IsEnum,
  IsString,
  MinLength,
  Matches,
  IsInt,
  Min,
  IsOptional,
  IsArray,
  ArrayUnique,
} from 'class-validator';
import { PaymentMethod } from '../../entities/payment.entity.js';

export class RequestPaymentDto {
  @IsUUID()
  @IsOptional()
  examId?: string;

  @IsUUID()
  @IsOptional()
  subjectId?: string;

  @IsUUID()
  @IsOptional()
  modelTestId?: string;

  @IsArray()
  @ArrayUnique()
  @IsUUID(undefined, { each: true })
  @IsOptional()
  selectedExamIds?: string[];

  @IsEnum(PaymentMethod)
  method: PaymentMethod;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  transactionId: string;

  @IsString()
  @IsNotEmpty()
  // @Matches(/^\d{11}$/, { message: 'Sender number must be 11 digits' })
  senderNumber: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  amount?: number; // in paisa
}
