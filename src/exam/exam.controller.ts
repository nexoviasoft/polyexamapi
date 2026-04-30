import { Controller, Get, Param, UseGuards, Req } from '@nestjs/common';
import { ExamService } from './exam.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('exams')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ExamController {
  constructor(private readonly examService: ExamService) {}

  @Get(':id/analytics')
  @Roles(UserRole.TEACHER)
  async getAnalytics(@Param('id') id: string, @Req() req: any) {
    return this.examService.getExamAnalytics(id, req.user.id);
  }
}
