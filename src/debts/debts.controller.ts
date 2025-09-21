import {
    Controller,
    Get,
    Param,
    ParseIntPipe,
} from '@nestjs/common';
import { DebtsService } from './debts.service';

@Controller('debts')
export class DebtsController {
    constructor(private readonly debtsService: DebtsService) { }

    @Get(':userId')
    getDebtsByUserId(@Param('userId', ParseIntPipe) userId: number) {
        return this.debtsService.getDebtsByUserId(userId);
    }
}