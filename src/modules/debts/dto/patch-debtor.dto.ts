import { IsBoolean, IsOptional } from 'class-validator';

export class PatchDebtorDto {
  @IsBoolean()
  @IsOptional()
  isConfirmRequested?: boolean;
}
