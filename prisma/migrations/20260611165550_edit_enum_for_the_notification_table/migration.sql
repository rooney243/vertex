/*
  Warnings:

  - The values [POST_COMMENT,POST_COMMENT_REPLY] on the enum `NotificationType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "NotificationType_new" AS ENUM ('INSTRUCTOR_REQUEST', 'COURSE_SUBMITTED', 'COURSE_UPDATED', 'LESSON_SUBMITTED', 'LESSON_UPDATED', 'PROJECT_SUBMITTED', 'PROJECT_UPDATED', 'NEW_ENROLLMENT', 'DISCUSSION_QUESTION', 'DISCUSSION_REPLY', 'PROJECT_SUBMISSION', 'PROJECT_RESUBMISSION', 'PROJECT_FEEDBACK', 'COURSE_REVIEW', 'COURSE_APPROVED', 'COURSE_REJECTED', 'LESSON_APPROVED', 'LESSON_REJECTED', 'PROJECT_APPROVED', 'PROJECT_REJECTED', 'INSTRUCTOR_REQUEST_APPROVED', 'INSTRUCTOR_REQUEST_REJECTED');
ALTER TABLE "Notification" ALTER COLUMN "type" TYPE "NotificationType_new" USING ("type"::text::"NotificationType_new");
ALTER TYPE "NotificationType" RENAME TO "NotificationType_old";
ALTER TYPE "NotificationType_new" RENAME TO "NotificationType";
DROP TYPE "public"."NotificationType_old";
COMMIT;
