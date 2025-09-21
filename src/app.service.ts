import { Injectable } from '@nestjs/common';
import { Debtor, User } from '@prisma/client';
import { PrismaService } from 'libs/prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prismaService: PrismaService) { }
  getHello() {
    return 'Hello World!';
  }
  async addUser(user: Omit<User, 'id'>) {
    const userToFound = await this.prismaService.user.findFirst({ where: { telegramId: user.telegramId } })
    if (userToFound) return user
    return this.prismaService.user.create({ data: user })
  }

}

