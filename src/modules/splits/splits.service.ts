import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Split } from '@prisma/client';
import { CreateSplitDto } from './dto/create-split.dto';

@Injectable()
export class SplitsService {
  constructor(private prisma: PrismaService) {}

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
        creator: true,
        debtors: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!split) {
      throw new NotFoundException(`Split with ID ${splitId} not found`);
    }

    return split;
  }

  async deleteSplit(splitId: number): Promise<Split> {
    return this.prisma.split.delete({
      where: { id: splitId },
    });
  }

  async getSplitsByUserId(userId: number): Promise<Split[]> {
    return this.prisma.split.findMany({
      where: {
        // Только splits где пользователь является создателем
        creatorId: userId,
      },
      include: {
        creator: true,
        debtors: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        creationDate: 'desc',
      },
    });
  }
}
