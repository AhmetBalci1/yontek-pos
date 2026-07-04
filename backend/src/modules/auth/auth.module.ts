import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import type { StringValue } from 'ms';
import { UserModule } from '../user/user.module';
import { CompanyModule } from '../company/company.module';
import { CommonModule } from 'src/common/common.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    CommonModule,
    ConfigModule,
    UserModule,
    CompanyModule,

    JwtModule.registerAsync({
      imports: [ConfigModule],

      inject: [ConfigService],

    useFactory: (configService: ConfigService) => ({
  secret: configService.getOrThrow<string>('JWT_SECRET'),

  signOptions: {
    expiresIn: configService.getOrThrow('JWT_EXPIRES_IN') as StringValue,
  },
}),
    }),
  ],

  controllers: [AuthController],

  providers: [AuthService],

  exports: [JwtModule],
})
export class AuthModule {}