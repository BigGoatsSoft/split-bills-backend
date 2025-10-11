import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDebtorDto {
  @IsNotEmpty()
  @IsNumber()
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
