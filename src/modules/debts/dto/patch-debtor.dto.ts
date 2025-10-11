import { IsBoolean } from 'class-validator';

export class PatchDebtorDto {
  @IsBoolean()
  isConfirmRequested?: boolean;
}
