import prisma from "@/lib/prisma"

async function clearRequests() {
  await prisma.requestAttachment.deleteMany()
  await prisma.requests.deleteMany()

  await prisma.$disconnect()

}

clearRequests()