import { IsString, IsOptional, IsInt, Min, IsBoolean } from 'class-validator';

export class CreateExamDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  questionBankId?: string;

  @IsString()
  @IsOptional()
  subjectId?: string;

  @IsString()
  @IsOptional()
  modelTestId?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  passMark?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  durationMinutes?: number;

  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @IsInt()
  @Min(0)
  @IsOptional()
  price?: number; // in paisa
}
