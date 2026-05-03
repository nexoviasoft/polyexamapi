import { Controller, Post, Get, Body, Param, UseGuards, Req } from '@nestjs/common';
import { StudentExamService } from './student-exam.service.js';
import { StartExamDto } from './dto/start-exam.dto.js';
import { SubmitExamDto } from './dto/submit-exam.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('student-exams')
export class StudentExamController {
  constructor(private readonly studentExamService: StudentExamService) {}

  @Post('start')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async startExam(@Body() dto: StartExamDto, @Req() req: any) {
    return this.studentExamService.startExam(dto.examId, req.user.id);
  }

  @Post('submit')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async submitExam(@Body() dto: SubmitExamDto, @Req() req: any) {
    return this.studentExamService.submitExam(dto, req.user.id);
  }

  @Get('history')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async getHistory(@Req() req: any) {
    return this.studentExamService.getMyExamHistory(req.user.id);
  }

  @Get('result/:studentExamId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async getResult(@Param('studentExamId') studentExamId: string, @Req() req: any) {
    return this.studentExamService.getExamResult(studentExamId, req.user.id);
  }

  @Get('session/:studentExamId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async getSession(@Param('studentExamId') studentExamId: string, @Req() req: any) {
    return this.studentExamService.getExamSession(studentExamId, req.user.id);
  }

  @Get('leaderboard/:examId')
  async getLeaderboard(@Param('examId') examId: string) {
    return this.studentExamService.getLeaderboard(examId);
  }
  @Get('leaderboard/subject/:subjectId')
  async getSubjectLeaderboard(@Param('subjectId') subjectId: string) {
    return this.studentExamService.getSubjectLeaderboard(subjectId);
  }

  @Get('leaderboard/modeltest/:modelTestId')
  async getModelTestLeaderboard(@Param('modelTestId') modelTestId: string) {
    return this.studentExamService.getModelTestLeaderboard(modelTestId);
  }

  @Get('analytics/subject/:subjectId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async getSubjectAnalytics(@Param('subjectId') subjectId: string, @Req() req: any) {
    return this.studentExamService.getSubjectAnalytics(subjectId, req.user.id);
  }

  @Get('analytics/modeltest/:modelTestId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  async getModelTestAnalytics(@Param('modelTestId') modelTestId: string, @Req() req: any) {
    return this.studentExamService.getModelTestAnalytics(modelTestId, req.user.id);
  }
}
