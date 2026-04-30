import { IsString, IsOptional, IsUUID } from 'class-validator';

export class CreateExamDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUUID()
  @IsOptional()
  questionBankId?: string;
}
