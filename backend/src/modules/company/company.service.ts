import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class CompanyService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

async findByCode(code: string) {
  return this.prisma.company.findFirst({
    where: {
      code,
      isActive: true,
      deletedAt: null,
    },
    include: {
      subscriptionPlan: true,
    },
  });
}
}
