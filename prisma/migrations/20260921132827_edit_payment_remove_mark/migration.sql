/*
  Warnings:

  - Made the column `platformFeeRate` on table `payment` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "payment" ALTER COLUMN "platformFeeRate" SET NOT NULL;
