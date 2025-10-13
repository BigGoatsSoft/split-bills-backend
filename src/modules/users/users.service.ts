import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtPayload } from '@/typings/user';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PatchUserDto } from './dto/patch-user.dto';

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

  async updateAccount(userId: number, patchUserDto: PatchUserDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: patchUserDto,
    });
  }

  async login(createUserDto: CreateUserDto) {
    const updatedUser = await this.prisma.user.upsert({
      where: { telegramId: createUserDto.telegramId },
      create: createUserDto,
      update: createUserDto,
      include: {
        debtors: true,
        splits: true,
      },
    });

    return await this.generateTokens({ id: updatedUser.id, telegramId: updatedUser.telegramId });
  }

  getMe(userId: number) {
    return this.prisma.user.findUnique({
      where: { id: userId },
    });
  }

  async refreshToken(refreshToken: string) {
    const payload: JwtPayload = await this.jwtService.verifyAsync(refreshToken, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
    });

    return this.generateTokens(payload);
  }
}
