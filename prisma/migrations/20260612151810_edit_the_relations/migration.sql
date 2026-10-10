/*
  Warnings:

  - You are about to drop the column `enrollmentId` on the `DiscussAns` table. All the data in the column will be lost.
  - You are about to drop the column `enrollmentId` on the `DiscussQues` table. All the data in the column will be lost.
  - Added the required column `userId` to the `DiscussAns` table without a default value. This is not possible if the table is not empty.
  - Added the required column `authorId` to the `DiscussQues` table without a default value. This is not possible if the table is not empty.
  - Added the required column `courseId` to the `DiscussQues` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "DiscussAns" DROP CONSTRAINT "DiscussAns_enrollmentId_fkey";

-- DropForeignKey
ALTER TABLE "DiscussQues" DROP CONSTRAINT "DiscussQues_enrollmentId_fkey";

-- AlterTable
ALTER TABLE "DiscussAns" DROP COLUMN "enrollmentId",
ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "DiscussQues" DROP COLUMN "enrollmentId",
ADD COLUMN     "authorId" TEXT NOT NULL,
ADD COLUMN     "courseId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "DiscussQues" ADD CONSTRAINT "DiscussQues_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiscussQues" ADD CONSTRAINT "DiscussQues_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiscussAns" ADD CONSTRAINT "DiscussAns_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
