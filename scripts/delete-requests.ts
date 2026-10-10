import prisma from "@/lib/prisma"

async function main() {
  const ids = [
    "cmuq4ekdb001ezot6aj1v0fi1",
    "cmuq4pwtf001gzot66b502y49",
    "cmuq4qlmd001izot61hek87j6"
  ]

  const result = await prisma.review.deleteMany({
    where: {
      id: {
        in: ids,
      },
    },
  })

}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())