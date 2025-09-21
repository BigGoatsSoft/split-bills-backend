import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { SplitsModule } from './splits/splits.module';
import { DebtsModule } from './debts/debts.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UsersModule,
    SplitsModule,
    DebtsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
