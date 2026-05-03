import { Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import { Teacher } from '../entities/teacher.entity';
import { Student } from '../entities/student.entity';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateTeacherProfileDto } from './dto/update-teacher-profile.dto';
import { UpdateStudentProfileDto } from './dto/update-student-profile.dto';
export declare class AuthService {
    private usersRepository;
    private teachersRepository;
    private studentsRepository;
    private candidateTypeRepository;
    private jwtService;
    constructor(usersRepository: Repository<User>, teachersRepository: Repository<Teacher>, studentsRepository: Repository<Student>, candidateTypeRepository: Repository<Candidatetype>, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: UserRole;
        };
        accessToken: string;
        refreshToken: string;
    } | {
        message: string;
        isPending: boolean;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: UserRole;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    generateTokens(user: User): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: UserRole;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    getMyProfile(userId: string): Promise<{
        id: string;
        name: string;
        email: string;
        role: UserRole;
    } | {
        teacher: {
            id: string;
            phone: string;
            education: string;
            platformName: string;
            location: string;
            photo: string;
            isApproved: boolean;
        } | null;
        id: string;
        name: string;
        email: string;
        role: UserRole;
    } | {
        student: {
            id: string;
            phone: string;
            institute: string;
            department: string;
            photo: string;
            freeExamsRemaining: number;
        } | null;
        id: string;
        name: string;
        email: string;
        role: UserRole;
    }>;
    updateTeacherProfile(userId: string, dto: UpdateTeacherProfileDto): Promise<{
        id: string;
        name: string;
        email: string;
        role: UserRole;
    } | {
        teacher: {
            id: string;
            phone: string;
            education: string;
            platformName: string;
            location: string;
            photo: string;
            isApproved: boolean;
        } | null;
        id: string;
        name: string;
        email: string;
        role: UserRole;
    } | {
        student: {
            id: string;
            phone: string;
            institute: string;
            department: string;
            photo: string;
            freeExamsRemaining: number;
        } | null;
        id: string;
        name: string;
        email: string;
        role: UserRole;
    }>;
    updateStudentProfile(userId: string, dto: UpdateStudentProfileDto): Promise<{
        id: string;
        name: string;
        email: string;
        role: UserRole;
    } | {
        teacher: {
            id: string;
            phone: string;
            education: string;
            platformName: string;
            location: string;
            photo: string;
            isApproved: boolean;
        } | null;
        id: string;
        name: string;
        email: string;
        role: UserRole;
    } | {
        student: {
            id: string;
            phone: string;
            institute: string;
            department: string;
            photo: string;
            freeExamsRemaining: number;
        } | null;
        id: string;
        name: string;
        email: string;
        role: UserRole;
    }>;
}
