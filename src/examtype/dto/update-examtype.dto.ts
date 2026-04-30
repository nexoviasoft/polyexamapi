import { PartialType } from '@nestjs/mapped-types';
import { CreateExamtypeDto } from './create-examtype.dto.js';

export class UpdateExamtypeDto extends PartialType(CreateExamtypeDto) {}
