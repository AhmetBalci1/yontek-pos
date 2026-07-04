import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsString()
  companyCode!: string;

  @IsString()
  username!: string;

  @IsString()
  @MinLength(6)
  password!: string;
}