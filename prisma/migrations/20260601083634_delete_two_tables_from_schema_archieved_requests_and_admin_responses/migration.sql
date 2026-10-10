/*
  Warnings:

  - You are about to drop the `AdminResponses` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ArchivedRequests` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "AdminResponses" DROP CONSTRAINT "AdminResponses_requestId_fkey";

-- DropForeignKey
ALTER TABLE "ArchivedRequests" DROP CONSTRAINT "ArchivedRequests_userId_fkey";

-- AlterTable
ALTER TABLE "Requests" ADD COLUMN     "reason" TEXT,
ADD COLUMN     "reviewedAt" TIMESTAMP(3),
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'PENDING';

-- DropTable
DROP TABLE "AdminResponses";

-- DropTable
DROP TABLE "ArchivedRequests";
