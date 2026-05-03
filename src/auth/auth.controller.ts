import { Controller, Post, Body, HttpCode, HttpStatus, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { UserRole } from '../entities/user.entity';
import { UpdateTeacherProfileDto } from './dto/update-teacher-profile.dto';
import { UpdateStudentProfileDto } from './dto/update-student-profile.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard, RolesGuard)
  me(@Req() req: any) {
    const userId = req.user?.id || req.user?.sub;
    return this.authService.getMyProfile(userId);
  }

  @Patch('teacher/profile')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.TEACHER)
  updateTeacherProfile(@Body() dto: UpdateTeacherProfileDto, @Req() req: any) {
    const userId = req.user?.id || req.user?.sub;
    return this.authService.updateTeacherProfile(userId, dto);
  }

  @Patch('student/profile')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  updateStudentProfile(@Body() dto: UpdateStudentProfileDto, @Req() req: any) {
    const userId = req.user?.id || req.user?.sub;
    return this.authService.updateStudentProfile(userId, dto);
  }
}
