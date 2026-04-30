import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { PaymentService } from './payment.service.js';
import { RequestPaymentDto } from './dto/request-payment.dto.js';
import { RejectPaymentDto } from './dto/reject-payment.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { PAYMENT_INSTRUCTIONS } from './payment.config.js';
import { PaymentStatus } from '../entities/payment.entity.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Get('instructions')
  getInstructions() {
    return PAYMENT_INSTRUCTIONS;
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Post('request')
  requestPayment(@Body() dto: RequestPaymentDto, @Request() req) {
    return this.paymentService.requestPayment(dto, req.user.sub);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Get('my')
  getMyPayments(@Request() req) {
    return this.paymentService.getMyPayments(req.user.sub);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Get('student/stats')
  getStudentStats(@Request() req) {
    return this.paymentService.getStudentStats(req.user.sub);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('pending')
  getPendingPayments() {
    return this.paymentService.getPendingPayments();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('all')
  getAllPayments(
    @Query('status') status?: PaymentStatus,
    @Query('method') method?: string,
    @Query('examId') examId?: string,
  ) {
    return this.paymentService.getAllPayments({ status, method, examId });
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post('approve/:paymentId')
  approvePayment(@Param('paymentId') paymentId: string, @Request() req) {
    return this.paymentService.approvePayment(paymentId, req.user.sub);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post('reject/:paymentId')
  rejectPayment(
    @Param('paymentId') paymentId: string,
    @Body() dto: RejectPaymentDto,
    @Request() req,
  ) {
    return this.paymentService.rejectPayment(paymentId, dto, req.user.sub);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.TEACHER)
  @Get('my-earnings')
  getTeacherEarnings(@Request() req) {
    return this.paymentService.getTeacherEarnings(req.user.sub);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('platform-revenue')
  getPlatformRevenue() {
    return this.paymentService.getPlatformRevenue();
  }
}
