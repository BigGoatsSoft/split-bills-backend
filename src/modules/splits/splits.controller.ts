import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { SplitsService } from './splits.service';
import { CreateSplitDto } from './dto/create-split.dto';

@Controller('splits')
export class SplitsController {
  constructor(private readonly splitsService: SplitsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createSplit(@Req() request: Request, @Body() createSplitDto: CreateSplitDto) {
    return this.splitsService.createSplit(request.user.id, createSplitDto);
  }

  @Get(':splitId')
  getSplit(@Param('splitId', ParseIntPipe) splitId: number) {
    return this.splitsService.getSplit(splitId);
  }

  @Delete(':splitId')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteSplit(@Req() request: Request, @Param('splitId', ParseIntPipe) splitId: number) {
    return this.splitsService.deleteSplit(request.user.id, splitId);
  }

  @Post(':splitId/notify')
  @HttpCode(HttpStatus.OK)
  async notifyDebtors(@Param('splitId', ParseIntPipe) splitId: number) {
    return this.splitsService.notifyDebtors(splitId);
  }

  @Post('/testBot')
  @HttpCode(HttpStatus.OK)
  async testBot(@Req() request: Request) {
    return this.splitsService.testBot(request.user.telegramId);
  }

  @Get('/me')
  getMySplits(@Req() request: Request) {
    return this.splitsService.getSplitsByUserId(request.user.id);
  }

  @Get(':splitId/paylink')
  async getPaylinkBySplitId(
    @Req() request: Request,
    @Param('splitId', ParseIntPipe) splitId: number
  ) {
    return this.splitsService.getPaylinkBySplitId(request.user.id, splitId);
  }
}
