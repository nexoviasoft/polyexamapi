import { IsUUID, IsNotEmpty, IsInt, Min, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AnswerItemDto {
  @IsNotEmpty()
  @Type(() => String)
  questionId: string;

  @IsUUID()
  @IsNotEmpty()
  selectedOptionId: string;
}

export class SubmitExamDto {
  @IsUUID()
  @IsNotEmpty()
  studentExamId: string;

  @IsInt()
  @Min(1)
  timeTakenSeconds: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AnswerItemDto)
  answers: AnswerItemDto[];
}
