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
import { QuestionBankService } from './question-bank.service.js';
import { CreateQuestionBankDto } from './dto/create-question-bank.dto.js';
import { UpdateQuestionBankDto } from './dto/update-question-bank.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('question-banks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QuestionBankController {
  constructor(private readonly questionBankService: QuestionBankService) {}

  @Post()
  @Roles(UserRole.TEACHER)
  create(@Body() createQuestionBankDto: CreateQuestionBankDto, @Req() req: any) {
    return this.questionBankService.create(createQuestionBankDto, req.user.id);
  }

  @Get('my')
  @Roles(UserRole.TEACHER)
  findMyBanks(@Req() req: any) {
    return this.questionBankService.findMyBanks(req.user.id);
  }

  @Get('public')
  findPublicBanks() {
    return this.questionBankService.findPublicBanks();
  }

  @Get(':id')
  @Roles(UserRole.TEACHER)
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.questionBankService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER)
  update(
    @Param('id') id: string,
    @Body() updateQuestionBankDto: UpdateQuestionBankDto,
    @Req() req: any,
  ) {
    return this.questionBankService.update(id, updateQuestionBankDto, req.user.id);
  }

  @Delete(':id')
  @Roles(UserRole.TEACHER)
  remove(@Param('id') id: string, @Req() req: any) {
    return this.questionBankService.delete(id, req.user.id);
  }
}
