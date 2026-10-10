/*
  Warnings:

  - You are about to drop the column `lastMessageId` on the `Chat` table. All the data in the column will be lost.
  - You are about to drop the column `lastMessageText` on the `Chat` table. All the data in the column will be lost.
  - You are about to drop the column `lastMessageTime` on the `Chat` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Chat" DROP COLUMN "lastMessageId",
DROP COLUMN "lastMessageText",
DROP COLUMN "lastMessageTime";
