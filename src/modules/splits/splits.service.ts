import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Split } from '@prisma/client';
import { CreateSplitDto } from './dto/create-split.dto';
import { TelegramService } from '../telegram/telegram.service';

@Injectable()
export class SplitsService {
  constructor(
    private prisma: PrismaService,
    private telegramService: TelegramService
  ) {}

  async getPaylinkBySplitId(userId: number, splitId: number) {
    const split = await this.prisma.split.findUnique({
      where: { id: splitId },
      select: {
        creator: { select: { bankOperationLinkId: true } },
        debtors: { select: { userId: true } },
      },
    });
    if (!split) {
      throw new NotFoundException('Split not found');
    }
    const isDebtor = split.debtors.some((d) => d.userId === userId);
    if (!isDebtor) {
      throw new NotFoundException('You are not a debtor in this split');
    }
    const bankOperationLinkId = split.creator.bankOperationLinkId;
    if (!bankOperationLinkId) {
      throw new NotFoundException('Creator has no bankOperationLink');
    }
    const bankOperationLink = await this.prisma.bankOperationLink.findUnique({
      where: { id: bankOperationLinkId },
    });
    if (!bankOperationLink) {
      throw new NotFoundException('BankOperationLink not found');
    }
    return bankOperationLink;
  }

  async createSplit(creatorId: number, createSplitDto: CreateSplitDto): Promise<Split> {
    return this.prisma.split.create({
      data: {
        creatorId,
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

  async getSplit(splitId: number): Promise<Split> {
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

  async deleteSplit(userId: number, splitId: number): Promise<Split> {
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

  async notifyDebtors(splitId: number) {
    const split = await this.prisma.split.findUnique({
      where: { id: splitId },
      include: {
        debtors: {
          include: {
            user: true,
          },
        },
      },
    });
    if (!split) throw new NotFoundException('Split not found');
    const telegramDebtors = split.debtors.filter((d) => d.user?.telegramId);
    if (!telegramDebtors.length) return { message: 'No debtors with Telegram ID' };
    await this.telegramService.notifyDebtors(
      telegramDebtors,
      `Ватафак бро бабки нада "${split.name}"`
    );
    return { message: 'Notifications sent', count: telegramDebtors.length };
  }
}
