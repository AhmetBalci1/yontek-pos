import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findByUsername(
    companyId: string,
    username: string,
  ) {
    return this.prisma.user.findFirst({
      where: {
        companyId,
        username,
        isActive: true,
        deletedAt: null,
      },
      include: {
        role: true,
        branch: true,
        company: true,
      },
    });
  }
}