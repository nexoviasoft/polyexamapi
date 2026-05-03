import { Controller, Get, Param, UseGuards, Req, Post, Body, Patch } from '@nestjs/common';
import { ExamService } from './exam.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';
import { CreateExamDto } from './dto/create-exam.dto.js';
import { UpdateExamDto } from './dto/update-exam.dto.js';

@Controller('exams')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ExamController {
  constructor(private readonly examService: ExamService) {}

  @Post()
  @Roles(UserRole.TEACHER)
  createExam(@Body() dto: CreateExamDto, @Req() req: any) {
    return this.examService.createExam(dto, req.user.id);
  }

  @Get('my')
  @Roles(UserRole.TEACHER)
  getMyExams(@Req() req: any) {
    return this.examService.getMyExams(req.user.id);
  }

  @Get(':id')
  @Roles(UserRole.TEACHER)
  getExamById(@Param('id') id: string, @Req() req: any) {
    return this.examService.getExamById(id, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER)
  updateExam(@Param('id') id: string, @Body() dto: UpdateExamDto, @Req() req: any) {
    return this.examService.updateExam(id, dto, req.user.id);
  }

  @Patch(':id/publish')
  @Roles(UserRole.TEACHER)
  publishExam(@Param('id') id: string, @Req() req: any) {
    return this.examService.publishExam(id, req.user.id);
  }

  @Get(':id/analytics')
  @Roles(UserRole.TEACHER)
  async getAnalytics(@Param('id') id: string, @Req() req: any) {
    return this.examService.getExamAnalytics(id, req.user.id);
  }
}
