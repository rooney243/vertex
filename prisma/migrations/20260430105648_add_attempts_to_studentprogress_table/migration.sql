/*
  Warnings:

  - You are about to drop the column `attempts` on the `lesson` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "StudentProgress" ADD COLUMN     "attempts" INTEGER;

-- AlterTable
ALTER TABLE "lesson" DROP COLUMN "attempts";
