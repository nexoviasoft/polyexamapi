import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('admin')
// @UseGuards(JwtAuthGuard, RolesGuard)
// @Roles(UserRole.ADMIN)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('users')
  async getUsers() {
    return this.adminService.getUsers();
  }

  @Get('teachers/pending')
  async getPendingTeachers() {
    return this.adminService.getPendingTeachers();
  }

  @Get('teachers/approved')
  async getApprovedTeachers() {
    return this.adminService.getApprovedTeachers();
  }

  @Get('teachers/earnings')
  async getTeacherEarningsOverview() {
    return this.adminService.getTeacherEarningsOverview();
  }

  @Get('teachers/:id/earnings')
  async getTeacherEarningsDetails(@Param('id') id: string) {
    return this.adminService.getTeacherEarningsDetails(id);
  }

  @Post('teachers/:id/approve')
  async approveTeacher(@Param('id') id: string) {
    return this.adminService.approveTeacher(id);
  }

  @Post('teachers/:id/reject')
  async rejectTeacher(@Param('id') id: string) {
    return this.adminService.rejectTeacher(id);
  }

  @Post('users/:id/activate')
  async activateUser(@Param('id') id: string) {
    return this.adminService.activateUser(id);
  }

  @Post('users/:id/deactivate')
  async deactivateUser(@Param('id') id: string) {
    return this.adminService.deactivateUser(id);
  }
}
