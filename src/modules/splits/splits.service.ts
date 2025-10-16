import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Split } from '@prisma/client';
import { CreateSplitDto } from './dto/create-split.dto';
import { TelegramService } from '../telegram/telegram.service';
import { JwtPayload } from '@/typings/user';

@Injectable()
export class SplitsService {
  constructor(
    private prisma: PrismaService,
    private telegramService: TelegramService
  ) {}

  async createSplit(creator: JwtPayload, createSplitDto: CreateSplitDto): Promise<Split> {
    const user = await this.prisma.user.findUnique({ where: { id: creator.id } });
    if (!user.cardErip && !user.cardNumber) {
      throw new NotFoundException('User has no card');
    }

    return this.prisma.split.create({
      data: {
        creatorId: creator.id,
        ...createSplitDto,
        creationDate: new Date(),
        debtors: {
          create: createSplitDto.debtors,
        },
      },
      include: {
        debtors: true,
      },
    });
  }

  async getSplit(splitId: string): Promise<Split> {
    const split = await this.prisma.split.findUnique({
      where: { id: splitId },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true,
            telegramId: true,
            bankOperationLink: true,
            cardErip: true,
            cardNumber: true,
          },
        },
        debtors: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                username: true,
                avatar: true,
                telegramId: true,
              },
            },
          },
        },
      },
    });

    if (!split) {
      throw new NotFoundException(`Split with ID ${splitId} not found`);
    }

    return split;
  }

  async deleteSplit(userId: number, splitId: string): Promise<Split> {
    const split = await this.prisma.split.findUnique({
      where: { id: splitId },
    });
    if (!split) {
      throw new NotFoundException(`Split with ID ${splitId} not found`);
    }
    if (split.creatorId !== userId) {
      throw new NotFoundException('You are not the creator of this split');
    }
    return this.prisma.split.delete({
      where: { id: splitId },
    });
  }

  async getSplitsByUserId(userId: number): Promise<Split[]> {
    return this.prisma.split.findMany({
      where: {
        creatorId: userId,
      },
      include: {
        creator: true,
        debtors: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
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

  async notifyDebtors(splitId: string) {
    const split = await this.prisma.split.findUnique({
      where: { id: splitId },
      include: {
        creator: true,
        debtors: {
          include: {
            user: true,
          },
        },
      },
    });
    if (!split) throw new NotFoundException('Split not found');
    const telegramDebtors = split.debtors.filter((d) => d.user?.telegramId && !d.payDate);
    if (!telegramDebtors.length) return { message: 'No associated debtors found' };

    await Promise.all(
      telegramDebtors.map((d) => {
        return this.telegramService.notifyDebtor(
          d.user.telegramId,
          splitId,
          `Split: ${split.name}\nAmount: ${d.amount} BYN\n${split.creator.notifyMessage || ''}`
        );
      })
    );
    return {
      message: `Notification${telegramDebtors.length > 1 ? 's' : ''} sent to ${telegramDebtors.length} debtor${telegramDebtors.length > 1 ? 's' : ''}`,
    };
  }
}
