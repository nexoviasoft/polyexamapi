import { Injectable, UnauthorizedException, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import { Teacher } from '../entities/teacher.entity';
import { Student } from '../entities/student.entity';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateTeacherProfileDto } from './dto/update-teacher-profile.dto';
import { UpdateStudentProfileDto } from './dto/update-student-profile.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Teacher)
    private teachersRepository: Repository<Teacher>,
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
    @InjectRepository(Candidatetype)
    private candidateTypeRepository: Repository<Candidatetype>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersRepository.findOne({ where: { email: registerDto.email } });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = this.usersRepository.create({
      ...registerDto,
      password: hashedPassword,
    });

    const savedUser = await this.usersRepository.save(user);

    if (savedUser.role === UserRole.TEACHER) {
      const teacher = this.teachersRepository.create({ 
        user: savedUser,
        phone: registerDto.phone,
        education: registerDto.education,
        platformName: registerDto.platformName,
        location: registerDto.location,
        photo: registerDto.photo,
        isApproved: false,
      });
      await this.teachersRepository.save(teacher);

      return {
        message: 'Registration successful. Your account is pending admin approval.',
        isPending: true,
      };
    } else if (savedUser.role === UserRole.STUDENT) {
      let candidateTypes: Candidatetype[] = [];
      if (registerDto.candidateTypes?.length) {
        candidateTypes = await this.candidateTypeRepository.find({
          where: { id: In(registerDto.candidateTypes) },
        });
      }

      const student = this.studentsRepository.create({
        user: savedUser,
        freeExamsRemaining: 1,
        phone: registerDto.phone,
        institute: registerDto.institute,
        department: registerDto.department,
        photo: registerDto.photo,
        candidateTypes,
      });
      await this.studentsRepository.save(student);
    }

    return this.generateTokens(savedUser);
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersRepository.findOne({ where: { email: loginDto.email } });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Your account has been deactivated by admin.');
    }

    if (user.role === UserRole.TEACHER) {
      const teacher = await this.teachersRepository.findOne({ where: { user: { id: user.id } } });
      if (teacher && !teacher.isApproved) {
        throw new UnauthorizedException('Your account is pending admin approval.');
      }
    }

    return this.generateTokens(user);
  }

  async generateTokens(user: User) {
    const payload = { sub: user.id, role: user.role };
    
    const accessToken = this.jwtService.sign(payload, { expiresIn: '1h' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    user.refreshToken = hashedRefreshToken;
    await this.usersRepository.save(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async getMyProfile(userId: string) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const baseProfile = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    if (user.role === UserRole.TEACHER) {
      const teacher = await this.teachersRepository.findOne({
        where: { user: { id: userId } },
      });

      return {
        ...baseProfile,
        teacher: teacher
          ? {
              id: teacher.id,
              phone: teacher.phone,
              education: teacher.education,
              platformName: teacher.platformName,
              location: teacher.location,
              photo: teacher.photo,
              isApproved: teacher.isApproved,
            }
          : null,
      };
    }

    if (user.role === UserRole.STUDENT) {
      const student = await this.studentsRepository.findOne({
        where: { user: { id: userId } },
      });

      return {
        ...baseProfile,
        student: student
          ? {
              id: student.id,
              phone: student.phone,
              institute: student.institute,
              department: student.department,
              photo: student.photo,
              freeExamsRemaining: student.freeExamsRemaining,
            }
          : null,
      };
    }

    return baseProfile;
  }

  async updateTeacherProfile(userId: string, dto: UpdateTeacherProfileDto) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    if (user.role !== UserRole.TEACHER) throw new ForbiddenException('Only teachers can update this profile');

    const teacher = await this.teachersRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });
    if (!teacher) throw new NotFoundException('Teacher profile not found');

    if (dto.name !== undefined) teacher.user.name = dto.name;
    if (dto.phone !== undefined) teacher.phone = dto.phone;
    if (dto.education !== undefined) teacher.education = dto.education;
    if (dto.platformName !== undefined) teacher.platformName = dto.platformName;
    if (dto.location !== undefined) teacher.location = dto.location;
    if (dto.photo !== undefined) teacher.photo = dto.photo;

    await this.usersRepository.save(teacher.user);
    await this.teachersRepository.save(teacher);

    return this.getMyProfile(userId);
  }

  async updateStudentProfile(userId: string, dto: UpdateStudentProfileDto) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    if (user.role !== UserRole.STUDENT) throw new ForbiddenException('Only students can update this profile');

    const student = await this.studentsRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });
    if (!student) throw new NotFoundException('Student profile not found');

    if (dto.name !== undefined) student.user.name = dto.name;
    if (dto.phone !== undefined) student.phone = dto.phone;
    if (dto.institute !== undefined) student.institute = dto.institute;
    if (dto.department !== undefined) student.department = dto.department;
    if (dto.photo !== undefined) student.photo = dto.photo;

    await this.usersRepository.save(student.user);
    await this.studentsRepository.save(student);

    return this.getMyProfile(userId);
  }
}
