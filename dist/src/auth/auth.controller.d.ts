import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UserRole } from '../entities/user.entity';
import { UpdateTeacherProfileDto } from './dto/update-teacher-profile.dto';
import { UpdateStudentProfileDto } from './dto/update-student-profile.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    me(req: any): Promise<{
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
    updateTeacherProfile(dto: UpdateTeacherProfileDto, req: any): Promise<{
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
    updateStudentProfile(dto: UpdateStudentProfileDto, req: any): Promise<{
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
