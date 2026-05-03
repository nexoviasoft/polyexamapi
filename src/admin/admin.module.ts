import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller.js';
import { AdminService } from './admin.service.js';
import { Teacher } from '../entities/teacher.entity.js';
import { User } from '../entities/user.entity.js';
import { Payment } from '../entities/payment.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Teacher, User, Payment])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
