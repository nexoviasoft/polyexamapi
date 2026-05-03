import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from '../entities/teacher.entity.js';
import { User } from '../entities/user.entity.js';
import { Payment, PaymentStatus } from '../entities/payment.entity.js';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
  ) {}

  async getPendingTeachers() {
    return this.teacherRepository.find({
      where: { isApproved: false },
      relations: ['user'],
    });
  }

  async getApprovedTeachers() {
    return this.teacherRepository.find({
      where: { isApproved: true },
      relations: ['user'],
      order: { id: 'DESC' },
    });
  }

  async getTeacherEarningsOverview() {
    const approvedTeachers = await this.teacherRepository.find({
      where: { isApproved: true },
      relations: ['user'],
      order: { id: 'DESC' },
    });

    if (!approvedTeachers.length) return [];

    const statsRows = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('payment.teacherId', 'teacherId')
      .addSelect('COUNT(*)', 'successPayments')
      .addSelect('MAX(payment.approvedAt)', 'lastApprovedAt')
      .where('payment.status = :status', { status: PaymentStatus.SUCCESS })
      .groupBy('payment.teacherId')
      .getRawMany();

    const statsMap = new Map(
      statsRows.map((row) => [
        row.teacherId,
        {
          successPayments: Number(row.successPayments || 0),
          lastApprovedAt: row.lastApprovedAt || null,
        },
      ]),
    );

    return approvedTeachers.map((teacher) => {
      const stats = statsMap.get(teacher.id);
      const totalEarningsInPaisa = Number(teacher.totalEarnings || 0);
      return {
        teacherId: teacher.id,
        name: teacher.user?.name || 'N/A',
        email: teacher.user?.email || 'N/A',
        phone: teacher.phone,
        platformName: teacher.platformName,
        totalEarningsInPaisa,
        totalEarningsInTaka: totalEarningsInPaisa / 100,
        successPayments: stats?.successPayments || 0,
        lastApprovedAt: stats?.lastApprovedAt || null,
      };
    });
  }

  async getTeacherEarningsDetails(teacherId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { id: teacherId, isApproved: true },
      relations: ['user'],
    });

    if (!teacher) {
      throw new NotFoundException('Approved teacher not found');
    }

    const payments = await this.paymentRepository.find({
      where: { teacher: { id: teacherId }, status: PaymentStatus.SUCCESS },
      relations: ['exam', 'student', 'student.user'],
      order: { approvedAt: 'DESC' },
    });

    const totalEarningsInPaisa = Number(teacher.totalEarnings || 0);

    return {
      teacher: {
        teacherId: teacher.id,
        name: teacher.user?.name || 'N/A',
        email: teacher.user?.email || 'N/A',
        phone: teacher.phone,
        platformName: teacher.platformName,
        totalEarningsInPaisa,
        totalEarningsInTaka: totalEarningsInPaisa / 100,
      },
      successPayments: payments.length,
      paymentHistory: payments.map((payment) => ({
        paymentId: payment.id,
        approvedAt: payment.approvedAt,
        studentName: payment.student?.user?.name || 'N/A',
        examTitle: payment.exam?.title || 'N/A',
        totalAmountInTaka: (payment.totalAmount || 0) / 100,
        teacherAmountInTaka: (payment.teacherAmount || 0) / 100,
        platformAmountInTaka: (payment.platformAmount || 0) / 100,
        method: payment.method,
      })),
    };
  }

  async getUsers() {
    const users = await this.userRepository.find({
      order: { createdAt: 'DESC' },
    });

    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      isActive: user.isActive,
    }));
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

  async activateUser(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.isActive = true;
    await this.userRepository.save(user);
    return { message: 'User activated successfully.' };
  }

  async deactivateUser(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.isActive = false;
    await this.userRepository.save(user);
    return { message: 'User deactivated successfully.' };
  }
}
