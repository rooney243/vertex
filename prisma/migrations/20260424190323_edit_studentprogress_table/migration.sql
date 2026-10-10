/*
  Warnings:

  - A unique constraint covering the columns `[enrollmentId,lessonId]` on the table `StudentProgress` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "StudentProgress_enrollmentId_lessonId_key" ON "StudentProgress"("enrollmentId", "lessonId");
