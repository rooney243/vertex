/*
  Warnings:

  - Added the required column `enrollmentId` to the `DiscussAns` table without a default value. This is not possible if the table is not empty.
  - Added the required column `enrollmentId` to the `DiscussQues` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "DiscussAns" ADD COLUMN     "enrollmentId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "DiscussQues" ADD COLUMN     "enrollmentId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "DiscussQues" ADD CONSTRAINT "DiscussQues_enrollmentId_fkey" FOREIGN KEY ("enrollmentId") REFERENCES "enrollment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiscussAns" ADD CONSTRAINT "DiscussAns_enrollmentId_fkey" FOREIGN KEY ("enrollmentId") REFERENCES "enrollment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
