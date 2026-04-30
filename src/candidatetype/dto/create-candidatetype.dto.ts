import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCandidatetypeDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;
}
