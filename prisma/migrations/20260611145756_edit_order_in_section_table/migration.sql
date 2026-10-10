/*
  Warnings:

  - A unique constraint covering the columns `[courseId,id]` on the table `section` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "section_order_key";

-- AlterTable
ALTER TABLE "lesson" ALTER COLUMN "order" DROP DEFAULT;
DROP SEQUENCE "lesson_order_seq";

-- AlterTable
ALTER TABLE "section" ALTER COLUMN "order" DROP DEFAULT;
DROP SEQUENCE "section_order_seq";

-- CreateIndex
CREATE UNIQUE INDEX "section_courseId_id_key" ON "section"("courseId", "id");
