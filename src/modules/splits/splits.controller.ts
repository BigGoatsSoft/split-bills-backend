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
} from '@nestjs/common';
import { SplitsService } from './splits.service';
import { CreateSplitDto } from './dto/create-split.dto';

@Controller('splits')
export class SplitsController {
  constructor(private readonly splitsService: SplitsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createSplit(@Body() createSplitDto: CreateSplitDto) {
    return this.splitsService.createSplit(createSplitDto);
  }

  @Get(':splitId')
  getSplit(@Param('splitId', ParseIntPipe) splitId: number) {
    return this.splitsService.getSplit(splitId);
  }

  @Delete(':splitId')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteSplit(@Param('splitId', ParseIntPipe) splitId: number) {
    return this.splitsService.deleteSplit(splitId);
  }

  @Get('/user/:userId')
  getSplitsByUserId(@Param('userId', ParseIntPipe) userId: number) {
    return this.splitsService.getSplitsByUserId(userId);
  }
}
