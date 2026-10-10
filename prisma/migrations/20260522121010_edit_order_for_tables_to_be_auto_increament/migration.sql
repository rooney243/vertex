/*
  Warnings:

  - A unique constraint covering the columns `[order]` on the table `Assignment` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[order]` on the table `lesson` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[order]` on the table `section` will be added. If there are existing duplicate values, this will fail.
  - Made the column `order` on table `Assignment` required. This step will fail if there are existing NULL values in that column.
  - Made the column `order` on table `lesson` required. This step will fail if there are existing NULL values in that column.
  - Made the column `order` on table `section` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
CREATE SEQUENCE assignment_order_seq;
ALTER TABLE "Assignment" ALTER COLUMN "order" SET NOT NULL,
ALTER COLUMN "order" SET DEFAULT nextval('assignment_order_seq');
ALTER SEQUENCE assignment_order_seq OWNED BY "Assignment"."order";

-- AlterTable
CREATE SEQUENCE lesson_order_seq;
ALTER TABLE "lesson" ALTER COLUMN "order" SET NOT NULL,
ALTER COLUMN "order" SET DEFAULT nextval('lesson_order_seq');
ALTER SEQUENCE lesson_order_seq OWNED BY "lesson"."order";

-- AlterTable
CREATE SEQUENCE section_order_seq;
ALTER TABLE "section" ALTER COLUMN "order" SET NOT NULL,
ALTER COLUMN "order" SET DEFAULT nextval('section_order_seq');
ALTER SEQUENCE section_order_seq OWNED BY "section"."order";

-- CreateIndex
CREATE UNIQUE INDEX "Assignment_order_key" ON "Assignment"("order");

-- CreateIndex
CREATE UNIQUE INDEX "lesson_order_key" ON "lesson"("order");

-- CreateIndex
CREATE UNIQUE INDEX "section_order_key" ON "section"("order");
