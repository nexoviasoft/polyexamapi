import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from '../entities/teacher.entity.js';
import { User } from '../entities/user.entity.js';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getPendingTeachers() {
    return this.teacherRepository.find({
      where: { isApproved: false },
      relations: ['user'],
    });
  }

  async approveTeacher(teacherId: string) {
    const teacher = await this.teacherRepository.findOne({ where: { id: teacherId } });
    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }
    
    teacher.isApproved = true;
    return this.teacherRepository.save(teacher);
  }

  async rejectTeacher(teacherId: string) {
    const teacher = await this.teacherRepository.findOne({ 
      where: { id: teacherId },
      relations: ['user']
    });
    
    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    const userId = teacher.user.id;
    
    // Delete teacher
    await this.teacherRepository.remove(teacher);
    // Delete associated user
    await this.userRepository.delete({ id: userId });

    return { message: 'Teacher request rejected and account deleted.' };
  }
}
