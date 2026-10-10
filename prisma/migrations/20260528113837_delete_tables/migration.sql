/*
  Warnings:

  - You are about to drop the `InstructorReview` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "InstructorReview" DROP CONSTRAINT "InstructorReview_instructorId_fkey";

-- DropForeignKey
ALTER TABLE "InstructorReview" DROP CONSTRAINT "InstructorReview_reviewedById_fkey";

-- DropTable
DROP TABLE "InstructorReview";
