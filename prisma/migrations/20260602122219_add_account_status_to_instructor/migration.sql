-- DropIndex
DROP INDEX "Requests_userId_key";

-- AlterTable
ALTER TABLE "Instructor" ADD COLUMN     "accountStatus" TEXT NOT NULL DEFAULT 'ACTIVE';
