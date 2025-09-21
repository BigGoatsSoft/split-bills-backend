import { IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    avatar: string;

    @IsNotEmpty()
    @IsString()
    username: string;
}