import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../libs/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from '@prisma/client';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findOrCreateByTelegramId(telegramId: number, createUserDto: CreateUserDto): Promise<User> {
        // Сначала пытаемся найти пользователя по Telegram ID
        const existingUser = await this.prisma.user.findFirst({
            where: { telegramId },
            include: {
                Debtor: true,
                Split: true,
            },
        });

        // Если пользователь найден, возвращаем его
        if (existingUser) {
            return existingUser;
        }

        // Если не найден, создаем нового пользователя
        return this.prisma.user.create({
            data: {
                ...createUserDto,
                telegramId, // Используем telegramId из параметра URL
            },
            include: {
                Debtor: true,
                Split: true,
            },
        });
    }
}