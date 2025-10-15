import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Split } from '@prisma/client';
import { TelegramService } from '../telegram/telegram.service';
import { PatchDebtorDto } from './dto/patch-debtor.dto';

@Injectable()
export class DebtsService {
  constructor(
    private prisma: PrismaService,
    private telegramService: TelegramService
  ) {}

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
            name: true,
            username: true,
            avatar: true,
            telegramId: true,
          },
        },
        debtors: true,
      },
      orderBy: {
        creationDate: 'desc',
      },
    });
  }

  async patchDebtor(userId: number, debtorId: number, patchData: PatchDebtorDto) {
    const debtor = await this.prisma.debtor.findUnique({
      where: { id: debtorId },
      include: {
        split: {
          include: {
            creator: true,
          },
        },
      },
    });
    if (!debtor) {
      throw new NotFoundException('Debtor not found');
    }
    if (debtor.userId && debtor.userId !== userId) {
      throw new ForbiddenException('This is debt of another user');
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    const username = user?.username ?? user?.name ?? 'unknown';

    if (patchData.isConfirmRequested) {
      if (debtor.userId === userId) {
        await this.telegramService.sendMessage(
          debtor.split.creator.telegramId,
          `User (${username}) requested payment confirmation in split (${debtor.split.name})`
        );
      }
    }
    if (!debtor.userId) {
      await this.telegramService.sendMessage(
        debtor.split.creator.telegramId,
        `User (${username}) accepted debt in split (${debtor.split.name})`
      );
    }

    return this.prisma.debtor.update({
      where: { id: debtorId },
      data: { ...patchData, userId },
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
    });
  }

  async confirmPayment(userId: number, debtorId: number) {
    const debtor = await this.prisma.debtor.findUnique({
      where: { id: debtorId },
      include: {
        split: {
          include: {
            creator: true,
          },
        },
        user: true,
      },
    });
    if (!debtor) {
      throw new NotFoundException('Debtor not found');
    }
    if (debtor.split.creatorId !== userId) {
      throw new ForbiddenException('You are not the creator of this split');
    }

    await this.telegramService.sendMessage(
      debtor.user?.telegramId ?? 0,
      `User (${debtor.split.creator.username ?? debtor.split.creator.name ?? 'unknown'}) confirmed your payment in split (${debtor.split.name})`
    );

    return this.prisma.debtor.update({
      where: { id: debtorId },
      data: { payDate: new Date() },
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
    });
  }
}
