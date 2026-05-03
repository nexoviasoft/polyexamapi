import { IsString, IsNotEmpty, IsUUID, IsOptional, IsBoolean, IsInt, Min } from 'class-validator';

export class CreateModeltestDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID()
  @IsNotEmpty()
  examTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  candidateTypeId: string;

  @IsUUID()
  @IsOptional()
  subjectId?: string;

  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @IsBoolean()
  @IsOptional()
  isPublic?: boolean;

  @IsInt()
  @Min(0)
  @IsOptional()
  price?: number;
}
