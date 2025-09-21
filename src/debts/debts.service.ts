import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../libs/prisma/prisma.service';
import { Split } from '@prisma/client';

@Injectable()
export class DebtsService {
    constructor(private prisma: PrismaService) { }

    async getDebtsByUserId(userId: number): Promise<Split[]> {
        return this.prisma.split.findMany({
            where: {
                // Splits где пользователь является должником
                debtors: {
                    some: {
                        userid: userId
                    }
                }
            },
            include: {
                creator: {
                    select: {
                        id: true,
                        username: true,
                        avatar: true,
                        telegramId: true
                    }
                },
                debtors: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                username: true,
                                avatar: true,
                                telegramId: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                creationDate: 'desc'
            }
        });
    }
}