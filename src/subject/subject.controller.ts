import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { SubjectService } from './subject.service.js';
import { CreateSubjectDto } from './dto/create-subject.dto.js';
import { UpdateSubjectDto } from './dto/update-subject.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('subject')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SubjectController {
  constructor(private readonly subjectService: SubjectService) { }

  @Post()
  @Roles(UserRole.TEACHER)
  create(@Body() createSubjectDto: CreateSubjectDto, @Req() req: any) {
    return this.subjectService.create(createSubjectDto, req.user.id);
  }

  @Get()

  findAll(@Req() req: any) {
    return this.subjectService.findAll(req.user.id);
  }

  @Get('student/my-subjects')
  @Roles(UserRole.STUDENT)
  findAllForStudent(@Req() req: any) {
    return this.subjectService.findAllForStudent(req.user.id);
  }

  @Get('student/:id')
  @Roles(UserRole.STUDENT)
  findOneForStudent(@Param('id') id: string, @Req() req: any) {
    return this.subjectService.findOneForStudent(id, req.user.id);
  }

  @Get(':id')
  @Roles(UserRole.TEACHER)
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.subjectService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER)
  update(@Param('id') id: string, @Body() updateSubjectDto: UpdateSubjectDto, @Req() req: any) {
    return this.subjectService.update(id, updateSubjectDto, req.user.id);
  }

  @Delete(':id')
  @Roles(UserRole.TEACHER)
  remove(@Param('id') id: string, @Req() req: any) {
    return this.subjectService.remove(id, req.user.id);
  }
}
