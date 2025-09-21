import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../libs/prisma/prisma.service';
import { Split } from '@prisma/client';
import { CreateSplitDto } from './dto/create-split.dto';
import { UpdateSplitDto } from './dto/update-split.dto';

@Injectable()
export class SplitsService {
    constructor(private prisma: PrismaService) { }

    async createSplit(createSplitDto: CreateSplitDto): Promise<Split> {
        return this.prisma.split.create({
            data: {
                creatorId: createSplitDto.creatorId,
                name: createSplitDto.name,
                description: createSplitDto.description,
                currencyId: createSplitDto.currencyId,
                creationDate: new Date(),
                debtors: {
                    create: createSplitDto.debtors.map(debtor => ({
                        userid: debtor.userid,
                        amount: debtor.amount,
                        name: debtor.name,
                        payDate: debtor.payDate,
                    }))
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
            }
        });
    }

    async getSplit(splitId: number): Promise<Split> {
        const split = await this.prisma.split.findUnique({
            where: { id: splitId },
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
            }
        });

        if (!split) {
            throw new NotFoundException(`Split with ID ${splitId} not found`);
        }

        return split;
    }

    async editSplit(splitId: number, updateSplitDto: UpdateSplitDto): Promise<Split> {
        const existingSplit = await this.prisma.split.findUnique({
            where: { id: splitId },
        });

        if (!existingSplit) {
            throw new NotFoundException(`Split with ID ${splitId} not found`);
        }

        // Обновляем split и связанных debtors
        return this.prisma.split.update({
            where: { id: splitId },
            data: {
                name: updateSplitDto.name,
                description: updateSplitDto.description,
                currencyId: updateSplitDto.currencyId,
                // Если есть новые debtors, удаляем старых и создаем новых
                ...(updateSplitDto.debtors && {
                    debtors: {
                        deleteMany: {},
                        create: updateSplitDto.debtors.map(debtor => ({
                            userid: debtor.userid,
                            amount: debtor.amount,
                            name: debtor.name,
                            payDate: debtor.payDate,
                        }))
                    }
                })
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
            }
        });
    }

    async deleteSplit(splitId: number): Promise<Split> {
        const existingSplit = await this.prisma.split.findUnique({
            where: { id: splitId },
            include: {
                creator: true,
                debtors: true
            }
        });

        if (!existingSplit) {
            throw new NotFoundException(`Split with ID ${splitId} not found`);
        }

        return this.prisma.split.delete({
            where: { id: splitId },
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
            }
        });
    }

    async getSplitsByUserId(userId: number): Promise<Split[]> {
        return this.prisma.split.findMany({
            where: {
                // Только splits где пользователь является создателем
                creatorId: userId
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