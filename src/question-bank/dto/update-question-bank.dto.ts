import { PartialType } from '@nestjs/mapped-types';
import { CreateQuestionBankDto } from './create-question-bank.dto.js';

export class UpdateQuestionBankDto extends PartialType(CreateQuestionBankDto) {}
