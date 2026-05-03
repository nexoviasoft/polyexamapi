export declare enum UserRole {
    ADMIN = "admin",
    TEACHER = "teacher",
    STUDENT = "student"
}
export declare class User {
    id: string;
    email: string;
    password: string;
    role: UserRole;
    name: string;
    isEmailVerified: boolean;
    isActive: boolean;
    refreshToken: string;
    createdAt: Date;
}
