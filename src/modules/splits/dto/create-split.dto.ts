import { IsNotEmpty, IsString, IsInt, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDebtorDto {
  @IsNotEmpty()
  @IsInt()
  amount: number;

  @IsNotEmpty()
  @IsString()
  name: string;
}

export class CreateSplitDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  // TODO: Add currency
  // @IsNotEmpty()
  // @IsInt()
  // currencyId: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDebtorDto)
  debtors: CreateDebtorDto[];
}
