import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import { Teacher } from '../entities/teacher.entity';
import { Student } from '../entities/student.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Teacher)
    private teachersRepository: Repository<Teacher>,
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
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
      const student = this.studentsRepository.create({ user: savedUser, freeExamsRemaining: 1 });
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
    
    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    user.refreshToken = hashedRefreshToken;
    await this.usersRepository.save(user);

    return {
      accessToken,
      refreshToken,
    };
  }
}
