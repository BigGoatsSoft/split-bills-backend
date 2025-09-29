import { Module } from '@nestjs/common';
import { BankOperationLinksService } from './bank-operation-links.service';
import { BankOperationLinksController } from './bank-operation-links.controller';
import { PrismaModule } from '@/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [BankOperationLinksController],
  providers: [BankOperationLinksService],
  exports: [BankOperationLinksService],
})
export class BankOperationLinksModule {}
