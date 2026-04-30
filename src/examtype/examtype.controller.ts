import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ExamtypeService } from './examtype.service.js';
import { CreateExamtypeDto } from './dto/create-examtype.dto.js';
import { UpdateExamtypeDto } from './dto/update-examtype.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('examtype')
export class ExamtypeController {
  constructor(private readonly examtypeService: ExamtypeService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() createExamtypeDto: CreateExamtypeDto) {
    return this.examtypeService.create(createExamtypeDto);
  }

  @Get()
  findAll() {
    return this.examtypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.examtypeService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updateExamtypeDto: UpdateExamtypeDto) {
    return this.examtypeService.update(id, updateExamtypeDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.examtypeService.remove(id);
  }
}
