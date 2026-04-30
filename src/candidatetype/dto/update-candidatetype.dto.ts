import { PartialType } from '@nestjs/mapped-types';
import { CreateCandidatetypeDto } from './create-candidatetype.dto';

export class UpdateCandidatetypeDto extends PartialType(CreateCandidatetypeDto) {}
