import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller.js';
import { AdminService } from './admin.service.js';
import { Teacher } from '../entities/teacher.entity.js';
import { User } from '../entities/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Teacher, User])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
