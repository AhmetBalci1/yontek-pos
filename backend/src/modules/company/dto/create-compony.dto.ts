import {
  IsString,
  MinLength,
} from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  companyName!: string;

  @IsString()
  companySlug!: string;

  @IsString()
  planCode!: string;

  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

  @IsString()
  username!: string;

  @IsString()
  @MinLength(8)
  password!: string;
}