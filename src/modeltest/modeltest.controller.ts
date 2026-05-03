import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ModeltestService } from './modeltest.service.js';
import { CreateModeltestDto } from './dto/create-modeltest.dto.js';
import { UpdateModeltestDto } from './dto/update-modeltest.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('modeltest')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ModeltestController {
  constructor(private readonly modeltestService: ModeltestService) { }

  @Post()
  @Roles(UserRole.TEACHER)
  create(@Body() createModeltestDto: CreateModeltestDto, @Req() req: any) {
    return this.modeltestService.create(createModeltestDto, req.user.id);
  }

  @Get()

  findAll(@Req() req: any) {
    return this.modeltestService.findAll(req.user.id);
  }

  @Get('student/my-modeltests')
  @Roles(UserRole.STUDENT)
  findAllForStudent(@Req() req: any) {
    return this.modeltestService.findAllForStudent(req.user.id);
  }

  @Get('student/:id')
  @Roles(UserRole.STUDENT)
  findOneForStudent(@Param('id') id: string, @Req() req: any) {
    return this.modeltestService.findOneForStudent(id, req.user.id);
  }

  @Get(':id')
  @Roles(UserRole.TEACHER)
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.modeltestService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER)
  update(@Param('id') id: string, @Body() updateModeltestDto: UpdateModeltestDto, @Req() req: any) {
    return this.modeltestService.update(id, updateModeltestDto, req.user.id);
  }

  @Delete(':id')
  @Roles(UserRole.TEACHER)
  remove(@Param('id') id: string, @Req() req: any) {
    return this.modeltestService.remove(id, req.user.id);
  }
}
