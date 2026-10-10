/*
  Warnings:

  - A unique constraint covering the columns `[courseId,order]` on the table `section` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "section_courseId_id_key";

-- CreateIndex
CREATE UNIQUE INDEX "section_courseId_order_key" ON "section"("courseId", "order");
