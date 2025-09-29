import { Controller, Post, Body, Patch, Res, Get, Req } from '@nestjs/common';
import { Response, Request } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from '@/guard/public.decorator';
import { ConfigService } from '@nestjs/config';
import { MILLISECONDS_IN_A_DAY } from '@/typings/shared';
import { PatchUserDto } from './dto/patch-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService
  ) {}

  @Public()
  @Post()
  async login(
    @Body() createUserDto: CreateUserDto,
    @Res({ passthrough: true }) response: Response
  ) {
    const tokens = await this.usersService.login(createUserDto);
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

  @Get('me')
  getMe(@Req() request: Request) {
    return this.usersService.getMe(request.user.id);
  }

  @Patch('me')
  async updateAccount(@Req() request: Request, @Body() patchUserDto: PatchUserDto) {
    return this.usersService.updateAccount(request.user.id, patchUserDto);
  }
}
