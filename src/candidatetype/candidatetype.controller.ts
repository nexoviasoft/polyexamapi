import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CandidatetypeService } from './candidatetype.service';
import { CreateCandidatetypeDto } from './dto/create-candidatetype.dto';
import { UpdateCandidatetypeDto } from './dto/update-candidatetype.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../entities/user.entity.js';

@Controller('candidatetype')
export class CandidatetypeController {
  constructor(private readonly candidatetypeService: CandidatetypeService) { }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() createCandidatetypeDto: CreateCandidatetypeDto) {
    return this.candidatetypeService.create(createCandidatetypeDto);
  }

  @Get()
  findAll() {
    return this.candidatetypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.candidatetypeService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updateCandidatetypeDto: UpdateCandidatetypeDto) {
    return this.candidatetypeService.update(id, updateCandidatetypeDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.candidatetypeService.remove(id);
  }
}
