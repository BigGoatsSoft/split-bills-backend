import { IsNotEmpty, IsNumber, IsCreditCard, IsString, IsOptional } from 'class-validator';

export class PatchUserDto {
  @IsNotEmpty()
  @IsString()
  cardErip: string;

  @IsNotEmpty()
  @IsCreditCard()
  cardNumber: string;

  @IsNotEmpty()
  @IsNumber()
  bankOperationLinkId: number;

  @IsOptional()
  @IsString()
  notifyMessage: string;
}
