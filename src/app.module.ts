import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BankOperationLinksModule } from './modules/bank-operation-links/bank-operation-links.module';
import { UsersModule } from './modules/users/users.module';
import { SplitsModule } from './modules/splits/splits.module';
import { DebtsModule } from './modules/debts/debts.module';
import { GuardModule } from './guard/guard.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './guard/auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GuardModule,
    UsersModule,
    SplitsModule,
    DebtsModule,
    BankOperationLinksModule,
  ],
  controllers: [],
  providers: [{ provide: APP_GUARD, useClass: AuthGuard }],
})
export class AppModule {}
