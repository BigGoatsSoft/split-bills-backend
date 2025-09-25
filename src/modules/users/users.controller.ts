import {
  Controller,
  Post,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Patch,
  Res,
  Get,
  Req,
} from '@nestjs/common';
import { Response, Request } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from '@/guard/public.decorator';
import { ConfigService } from '@nestjs/config';
import { MILLISECONDS_IN_A_DAY } from '@/typings/shared';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService
  ) {}

  @Public()
  @Post(':telegramId')
  @HttpCode(HttpStatus.OK)
  async findOrCreateByTelegramId(
    @Param('telegramId', ParseIntPipe) telegramId: number,
    @Body() createUserDto: CreateUserDto,
    @Res({ passthrough: true }) response: Response
  ) {
    const tokens = await this.usersService.findOrCreateByTelegramId(telegramId, createUserDto);
    response.cookie('refreshToken', tokens.refreshToken, {
      maxAge:
        Number(String(this.configService.get('JWT_REFRESH_EXPIRES_IN')).slice(0, -1)) *
        MILLISECONDS_IN_A_DAY,
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });
    return { accessToken: tokens.accessToken };
  }

  @Public()
  @Get('refresh')
  @HttpCode(HttpStatus.OK)
  async refreshToken(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const refreshToken = request.cookies['refreshToken'];
    const tokens = await this.usersService.refreshToken(refreshToken);

    response.cookie('refreshToken', tokens.refreshToken, {
      maxAge:
        Number(String(this.configService.get('JWT_REFRESH_EXPIRES_IN')).slice(0, -1)) *
        MILLISECONDS_IN_A_DAY,
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });
    return { accessToken: tokens.accessToken };
  }

  @Patch('account')
  @HttpCode(HttpStatus.OK)
  async updateBankAccountId(@Req() request: Request, @Body('bankAccountId') bankAccountId: string) {
    return this.usersService.updateBankAccountId(request.user.id, bankAccountId);
  }
}
