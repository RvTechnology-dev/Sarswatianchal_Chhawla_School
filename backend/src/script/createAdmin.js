import bcrypt from "bcryptjs";
import prisma from "../config/prismaClient.js";

async function main() {
  const hashed = await bcrypt.hash("admin123", 10);

  await prisma.admin.create({
    data: {
      email: "admin@school.com",
      password: hashed,
      name: "Super Admin",
    },
  });

  console.log("Admin created");
  await prisma.$disconnect();
}

main().catch(console.error);
