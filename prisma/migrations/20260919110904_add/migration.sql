-- CreateTable
CREATE TABLE "Platform" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "logoURL" TEXT NOT NULL,
    "description" TEXT,
    "timezone" TEXT,
    "defaultCurrency" TEXT NOT NULL,
    "defaultLanguage" TEXT NOT NULL,
    "contactEmail" TEXT NOT NULL,

    CONSTRAINT "Platform_pkey" PRIMARY KEY ("id")
);
