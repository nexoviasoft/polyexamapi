import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsUUID, IsOptional } from 'class-validator';

export class CreateSubjectDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @IsBoolean()
  @IsOptional()
  isPublic?: boolean;

  @IsUUID()
  @IsNotEmpty()
  examTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  candidateTypeId: string;
}
