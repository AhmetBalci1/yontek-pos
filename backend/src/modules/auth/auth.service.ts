import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { CompanyService } from '../company/company.service';
import { UserService } from '../user/user.service';
import { PasswordService } from '../../common/security/password.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly companyService: CompanyService,
    private readonly userService: UserService,
    private readonly passwordService: PasswordService,
  ) {}
  async login(loginDto: LoginDto) {
  return {
    message: 'Login endpoint hazır.',
  };
}
}
