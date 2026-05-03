import { UserRole } from '../../entities/user.entity';
export declare class RegisterDto {
    email: string;
    password: string;
    name: string;
    role: UserRole;
    phone?: string;
    education?: string;
    platformName?: string;
    location?: string;
    photo?: string;
    institute?: string;
    department?: string;
    candidateTypes?: string[];
}
