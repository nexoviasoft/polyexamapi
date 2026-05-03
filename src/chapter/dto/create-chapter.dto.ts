import { IsString, IsNotEmpty, IsUUID, IsOptional } from 'class-validator';

export class CreateChapterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID()
  @IsNotEmpty()
  subjectId: string;

  @IsUUID()
  @IsOptional()
  candidateTypeId?: string;
}
