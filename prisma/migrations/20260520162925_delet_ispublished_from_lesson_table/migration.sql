-- AlterTable
ALTER TABLE "course" ALTER COLUMN "status" SET DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "lesson" ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'DRAFT';
