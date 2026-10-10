import prisma from "@/lib/prisma";

async function main() {
  await prisma.revenueSettings.deleteMany();
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());