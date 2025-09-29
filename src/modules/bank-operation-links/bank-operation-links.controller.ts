import { Controller, Get } from '@nestjs/common';
import { BankOperationLinksService } from './bank-operation-links.service';

@Controller('bank-operation-links')
export class BankOperationLinksController {
  constructor(private readonly bankOperationLinksService: BankOperationLinksService) {}

  @Get()
  getBankOperationLinks() {
    return this.bankOperationLinksService.getBankOperationLinks();
  }
}
