/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `Requests` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Requests_userId_key" ON "Requests"("userId");
