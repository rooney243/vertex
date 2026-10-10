/*
  Warnings:

  - You are about to drop the column `sectionId` on the `question` table. All the data in the column will be lost.
  - Added the required column `lessonId` to the `question` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "question" DROP CONSTRAINT "question_sectionId_fkey";

-- AlterTable
ALTER TABLE "question" DROP COLUMN "sectionId",
ADD COLUMN     "lessonId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "question" ADD CONSTRAINT "question_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
