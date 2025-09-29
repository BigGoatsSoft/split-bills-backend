import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class BankOperationLinksService {
  constructor(private prisma: PrismaService) {}

  async getBankOperationLinks() {
    return this.prisma.bankOperationLink.findMany();
  }
}
