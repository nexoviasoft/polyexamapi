import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateQuestionBankDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  isPublic?: boolean;

  @IsString()
  @IsOptional()
  subjectId?: string;

  @IsString()
  @IsOptional()
  modelTestId?: string;
}
