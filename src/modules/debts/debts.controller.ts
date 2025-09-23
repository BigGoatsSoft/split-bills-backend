
import { Controller, Get, Req } from '@nestjs/common';
import { Request } from 'express';
import { DebtsService } from './debts.service';

@Controller('debts')
export class DebtsController {
  constructor(private readonly debtsService: DebtsService) {}

  @Get('/me')
  getDebtsByUserId(@Req() request: Request) {
    return this.debtsService.getDebtsByUserId(request.user.id);
  }
}
