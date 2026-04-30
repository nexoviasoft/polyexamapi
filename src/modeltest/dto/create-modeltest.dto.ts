import { IsString, IsNotEmpty, IsUUID, IsOptional } from 'class-validator';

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
}
