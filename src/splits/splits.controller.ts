import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Param,
    Body,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { SplitsService } from './splits.service';
import { CreateSplitDto } from './dto/create-split.dto';
import { UpdateSplitDto } from './dto/update-split.dto';

@Controller('splits')
export class SplitsController {
    constructor(private readonly splitsService: SplitsService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    createSplit(@Body() createSplitDto: CreateSplitDto) {
        return this.splitsService.createSplit(createSplitDto);
    }

    @Get('split/:splitId')
    getSplit(@Param('splitId', ParseIntPipe) splitId: number) {
        return this.splitsService.getSplit(splitId);
    }

    @Patch('split/:splitId')
    editSplit(
        @Param('splitId', ParseIntPipe) splitId: number,
        @Body() updateSplitDto: UpdateSplitDto,
    ) {
        return this.splitsService.editSplit(splitId, updateSplitDto);
    }

    @Delete('split/:splitId')
    @HttpCode(HttpStatus.NO_CONTENT)
    deleteSplit(@Param('splitId', ParseIntPipe) splitId: number) {
        return this.splitsService.deleteSplit(splitId);
    }

    @Get(':userId')
    getSplitsByUserId(@Param('userId', ParseIntPipe) userId: number) {
        return this.splitsService.getSplitsByUserId(userId);
    }
}