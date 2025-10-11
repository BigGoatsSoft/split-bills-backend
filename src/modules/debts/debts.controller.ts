import { Controller, Get, Patch, Req, Param, Body, ParseIntPipe, Post } from '@nestjs/common';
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

  @Patch('/:debtorId')
  patchDebtor(
    @Req() request: Request,
    @Param('debtorId', ParseIntPipe) debtorId: number,
    @Body() patchData: PatchDebtorDto
  ) {
    return this.debtsService.patchDebtor(request.user.id, debtorId, patchData);
  }

  @Post('/:debtorId/confirm-payment')
  confirmPayment(@Req() request: Request, @Param('debtorId', ParseIntPipe) debtorId: number) {
    return this.debtsService.confirmPayment(request.user.id, debtorId);
  }
}
