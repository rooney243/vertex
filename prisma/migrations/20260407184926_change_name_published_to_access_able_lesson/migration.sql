/*
  Warnings:

  - You are about to drop the column `published` on the `lesson` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "lesson" DROP COLUMN "published",
ADD COLUMN     "accessAble" BOOLEAN NOT NULL DEFAULT false;
