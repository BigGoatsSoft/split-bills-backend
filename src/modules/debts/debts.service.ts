import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Split } from '@prisma/client';
import { TelegramService } from '../telegram/telegram.service';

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
  async patchDebtor(userId: number, debtorId: number, dto: { requestPaymentConfirm?: boolean }) {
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
    if (!debtor) return null;
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    const username = user?.username ?? user?.name ?? 'unknown';
    if (dto.requestPaymentConfirm !== undefined) {
      if (debtor.userId === userId) {
        await this.telegramService.sendMessage(
          debtor.split.creator.telegramId,
          `Пользователь (${username}) отправил запрос на подтверждение получения вами денег в вашем сплите ${debtor.split.name}`
        );
        return this.prisma.debtor.update({
          where: { id: debtorId },
          data: { isConfirmRequested: true },
        });
      }
      return null;
    }
    if (debtor.userId === null || debtor.userId === userId) {
      await this.telegramService.sendMessage(
        debtor.split.creator.telegramId,
        `Пользователь (${username}) подключился к вашему сплиту (${debtor.split.name})`
      );
      return this.prisma.debtor.update({
        where: { id: debtorId },
        data: { userId: userId },
      });
    }
    return null;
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
    if (!debtor) return null;
    if (debtor.split.creatorId !== userId) return null;
    await this.telegramService.sendMessage(
      debtor.user?.telegramId ?? 0,
      `Пользователь (${debtor.split.creator.username ?? debtor.split.creator.name ?? 'unknown'}) подтвердил получение денег от вас в сплите (${debtor.split.name})`
    );
    return this.prisma.debtor.update({
      where: { id: debtorId },
      data: { payDate: new Date() },
    });
  }
}
