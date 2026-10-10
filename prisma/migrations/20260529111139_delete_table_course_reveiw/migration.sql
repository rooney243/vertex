/*
  Warnings:

  - You are about to drop the `CourseReview` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "CourseReview" DROP CONSTRAINT "CourseReview_courseId_fkey";

-- DropForeignKey
ALTER TABLE "CourseReview" DROP CONSTRAINT "CourseReview_reviewedById_fkey";

-- DropTable
DROP TABLE "CourseReview";
