import { Controller, Get, Patch, Req, Param, Body, ParseIntPipe } from '@nestjs/common';
import { Request } from 'express';
import { DebtsService } from './debts.service';
import { PatchDebtorDto } from './dto/patch-debtor.dto';

@Controller('debts')
export class DebtsController {
  constructor(private readonly debtsService: DebtsService) {}

  @Get('/me')
  getDebtsByUserId(@Req() request: Request) {
    return this.debtsService.getDebtsByUserId(request.user.id);
  }

  @Patch('/patchDebtor/:debtorId')
  patchDebtor(
    @Req() request: Request,
    @Param('debtorId', ParseIntPipe) debtorId: number,
    @Body() dto: PatchDebtorDto
  ) {
    return this.debtsService.patchDebtor(request.user.id, debtorId, dto);
  }

  @Patch('/confirmPayment/:debtorId')
  confirmPayment(@Req() request: Request, @Param('debtorId', ParseIntPipe) debtorId: number) {
    return this.debtsService.confirmPayment(request.user.id, debtorId);
  }
}
