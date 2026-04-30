import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ChapterService } from './chapter.service.js';
import { CreateChapterDto } from './dto/create-chapter.dto.js';
import { UpdateChapterDto } from './dto/update-chapter.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('chapter')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ChapterController {
  constructor(private readonly chapterService: ChapterService) {}

  @Post()
  @Roles(UserRole.TEACHER)
  create(@Body() createChapterDto: CreateChapterDto, @Req() req: any) {
    return this.chapterService.create(createChapterDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.TEACHER)
  findAll(@Req() req: any) {
    return this.chapterService.findAll(req.user.id);
  }

  @Get(':id')
  @Roles(UserRole.TEACHER)
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.chapterService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER)
  update(@Param('id') id: string, @Body() updateChapterDto: UpdateChapterDto, @Req() req: any) {
    return this.chapterService.update(id, updateChapterDto, req.user.id);
  }

  @Delete(':id')
  @Roles(UserRole.TEACHER)
  remove(@Param('id') id: string, @Req() req: any) {
    return this.chapterService.remove(id, req.user.id);
  }
}
