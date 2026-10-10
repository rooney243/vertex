/*
  Warnings:

  - A unique constraint covering the columns `[userId,targetId,targetType]` on the table `Requests` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Requests_userId_key";

-- CreateIndex
CREATE UNIQUE INDEX "Requests_userId_targetId_targetType_key" ON "Requests"("userId", "targetId", "targetType");
