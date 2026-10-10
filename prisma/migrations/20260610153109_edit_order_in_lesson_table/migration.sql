/*
  Warnings:

  - A unique constraint covering the columns `[sectionId,order]` on the table `lesson` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "lesson_order_key";

-- AlterTable
ALTER TABLE "course" ADD COLUMN     "averageRating" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "enrollmentCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "ratingsCount" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX "lesson_sectionId_order_key" ON "lesson"("sectionId", "order");
