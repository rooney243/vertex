-- CreateTable
CREATE TABLE "MaintenanceSettings" (
    "id" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "message" TEXT NOT NULL,
    "endTime" TIMESTAMP(3),

    CONSTRAINT "MaintenanceSettings_pkey" PRIMARY KEY ("id")
);
