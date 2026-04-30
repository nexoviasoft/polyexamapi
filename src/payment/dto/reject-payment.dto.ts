import { IsString, IsNotEmpty } from 'class-validator';

export class RejectPaymentDto {
  @IsString()
  @IsNotEmpty()
  rejectionReason: string;
}
