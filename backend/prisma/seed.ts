import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("🌱 Seeding database...");

  const plans = [
    {
      code: "STARTER",
      name: "Starter",
      description: "Küçük işletmeler için başlangıç paketi",
      maxBranches: 1,
      maxUsers: 5,
      maxProducts: 250,
      monthlyPrice: 999,
      yearlyPrice: 9990,
      sortOrder: 1,
      isDefault: true,
      isActive: true,
    },
    {
      code: "PRO",
      name: "Professional",
      description: "Büyüyen işletmeler için",
      maxBranches: 5,
      maxUsers: 30,
      maxProducts: 3000,
      monthlyPrice: 2999,
      yearlyPrice: 29990,
      sortOrder: 2,
      isDefault: false,
      isActive: true,
    },
    {
      code: "ENTERPRISE",
      name: "Enterprise",
      description: "Kurumsal zincir restoranlar",
      maxBranches: 9999,
      maxUsers: 9999,
      maxProducts: 999999,
      monthlyPrice: 9999,
      yearlyPrice: 99990,
      sortOrder: 3,
      isDefault: false,
      isActive: true,
    },
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({
      where: {
        code: plan.code,
      },
      update: plan,
      create: plan,
    });
  }

  console.log("✅ Subscription plans created.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });