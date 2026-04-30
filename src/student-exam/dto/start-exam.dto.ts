import { IsUUID, IsNotEmpty } from 'class-validator';

export class StartExamDto {
  @IsUUID()
  @IsNotEmpty()
  examId: string;
}
