/*
  Warnings:

  - You are about to drop the `AssignmentReview` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `LessonReview` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "AssignmentReview" DROP CONSTRAINT "AssignmentReview_assignmentId_fkey";

-- DropForeignKey
ALTER TABLE "AssignmentReview" DROP CONSTRAINT "AssignmentReview_reviewedById_fkey";

-- DropForeignKey
ALTER TABLE "LessonReview" DROP CONSTRAINT "LessonReview_lessonId_fkey";

-- DropForeignKey
ALTER TABLE "LessonReview" DROP CONSTRAINT "LessonReview_reviewedById_fkey";

-- DropTable
DROP TABLE "AssignmentReview";

-- DropTable
DROP TABLE "LessonReview";
