import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { QuestionService } from './question.service.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { UpdateQuestionDto } from './dto/update-question.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('questions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QuestionController {
  constructor(private readonly questionService: QuestionService) {}

  @Post()
  @Roles(UserRole.TEACHER)
  create(@Body() createQuestionDto: CreateQuestionDto, @Req() req: any) {
    return this.questionService.create(createQuestionDto, req.user.id);
  }

  @Get('bank/:bankId')
  @Roles(UserRole.TEACHER)
  findByBank(@Param('bankId') bankId: string, @Req() req: any) {
    return this.questionService.findByBank(bankId, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER)
  update(@Param('id') id: string, @Body() updateQuestionDto: UpdateQuestionDto, @Req() req: any) {
    return this.questionService.updateQuestion(id, updateQuestionDto, req.user.id);
  }

  @Delete(':id')
  @Roles(UserRole.TEACHER)
  remove(@Param('id') id: string, @Req() req: any) {
    return this.questionService.deleteQuestion(id, req.user.id);
  }
}
