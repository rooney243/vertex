-- AlterTable
ALTER TABLE "DiscussAns" ADD COLUMN     "parentId" TEXT;

-- AddForeignKey
ALTER TABLE "DiscussAns" ADD CONSTRAINT "DiscussAns_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "DiscussAns"("id") ON DELETE SET NULL ON UPDATE CASCADE;
