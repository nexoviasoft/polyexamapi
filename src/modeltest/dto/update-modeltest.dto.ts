import { PartialType } from '@nestjs/mapped-types';
import { CreateModeltestDto } from './create-modeltest.dto.js';

export class UpdateModeltestDto extends PartialType(CreateModeltestDto) {}
