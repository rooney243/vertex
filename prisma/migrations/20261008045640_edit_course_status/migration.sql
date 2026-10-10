/*
  Warnings:

  - The `status` column on the `course` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `status` column on the `lesson` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[enrollmentId]` on the table `review` will be added. If there are existing duplicate values, this will fail.
  - Made the column `role` on table `user` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "CourseStatus" AS ENUM ('DRAFT', 'PENDING', 'EDITING', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "LessonStatus" AS ENUM ('DRAFT', 'EDITING', 'PENDING', 'PUBLISHED', 'ARCHIVED');

-- AlterTable
ALTER TABLE "course" DROP COLUMN "status",
ADD COLUMN     "status" "CourseStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "lesson" DROP COLUMN "status",
ADD COLUMN     "status" "LessonStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "user" ALTER COLUMN "role" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "review_enrollmentId_key" ON "review"("enrollmentId");
