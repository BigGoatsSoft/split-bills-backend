import { Controller, Post, Body, Param, ParseIntPipe, HttpCode, HttpStatus, Patch, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from '@/guard/public.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post(':telegramId')
  @HttpCode(HttpStatus.OK)
  findOrCreateByTelegramId(
    @Param('telegramId', ParseIntPipe) telegramId: number,
    @Body() createUserDto: CreateUserDto
  ) {
    return this.usersService.findOrCreateByTelegramId(telegramId, createUserDto);
  }
  @Patch('account')
  @HttpCode(HttpStatus.OK)
  async updateBankAccountId(@Req() request, @Body('bankAccountId') bankAccountId: string) {
    return this.usersService.updateBankAccountId(request.user.id, bankAccountId);
  }
}
