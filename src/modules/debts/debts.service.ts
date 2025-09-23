import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Split } from '@prisma/client';

@Injectable()
export class DebtsService {
  constructor(private prisma: PrismaService) {}

  async getDebtsByUserId(userId: number): Promise<Split[]> {
    return this.prisma.split.findMany({
      where: {
        debtors: {
          some: {
            userId: userId,
          },
        },
      },
      include: {
        creator: {
          select: {
            id: true,
            username: true,
            avatar: true,
            telegramId: true,
          },
        },
        debtors: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
                avatar: true,
                telegramId: true,
              },
            },
          },
        },
      },
      orderBy: {
        creationDate: 'desc',
      },
    });
  }
}
