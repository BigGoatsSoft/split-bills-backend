import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtPayload } from '@/typings/user';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  async generateTokens(payload: JwtPayload) {
    return {
      accessToken: await this.jwtService.signAsync(payload),
      refreshToken: await this.jwtService.signAsync(payload, {
        expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN'),
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      }),
    };
  }

  async findOrCreateByTelegramId(telegramId: number, createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.user.findFirst({
      where: { telegramId },
      include: {
        Debtor: true,
        Split: true,
      },
    });

    const updatedUser = await this.prisma.user.upsert({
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

    return await this.generateTokens(updatedUser);
  }

  async refreshToken(refreshToken: string) {
    const payload: JwtPayload = await this.jwtService.verifyAsync(refreshToken, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
    });

    return this.generateTokens(payload);
  }
}
