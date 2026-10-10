/*
  Warnings:

  - Made the column `subtitle` on table `course` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Instructor" ADD COLUMN     "specialization" TEXT;

-- AlterTable
ALTER TABLE "course" ALTER COLUMN "subtitle" SET NOT NULL;
