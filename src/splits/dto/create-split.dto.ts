import { IsNotEmpty, IsString, IsInt, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDebtorDto {
    @IsNotEmpty()
    @IsInt()
    userid: number;

    @IsNotEmpty()
    @IsInt()
    amount: number;

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsOptional()
    payDate?: Date;
}

export class CreateSplitDto {
    @IsNotEmpty()
    @IsInt()
    creatorId: number;

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsNotEmpty()
    @IsInt()
    currencyId: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateDebtorDto)
    debtors: CreateDebtorDto[];
}