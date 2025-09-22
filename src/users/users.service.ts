import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../libs/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findOrCreateByTelegramId(telegramId: number, createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.prisma.user.findFirst({
      where: { telegramId },
      include: {
        Debtor: true,
        Split: true,
      },
    });

    return this.prisma.user.upsert({
      create: {
        ...createUserDto,
        telegramId,
      },
      update: {
        id: existingUser.id,
        ...createUserDto,
        telegramId,
      },
      where: { id: existingUser?.id },
      include: {
        Debtor: true,
        Split: true,
      },
    });
  }
}
