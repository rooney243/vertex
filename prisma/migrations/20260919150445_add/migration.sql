-- CreateTable
CREATE TABLE "CourseApproval" (
    "id" TEXT NOT NULL,
    "requireApproval" BOOLEAN NOT NULL,

    CONSTRAINT "CourseApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CoursePricing" (
    "id" TEXT NOT NULL,
    "allowFreeCourses" BOOLEAN NOT NULL,
    "allowPaidCourses" BOOLEAN NOT NULL,
    "minPrice" TEXT NOT NULL,
    "MaxPrice" TEXT NOT NULL,

    CONSTRAINT "CoursePricing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RevenueSettings" (
    "id" TEXT NOT NULL,
    "platformShare" TEXT NOT NULL,

    CONSTRAINT "RevenueSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CourseContentRequirements" (
    "id" TEXT NOT NULL,
    "description" BOOLEAN NOT NULL,
    "image" BOOLEAN NOT NULL,
    "category" BOOLEAN NOT NULL,
    "section" BOOLEAN NOT NULL,
    "lesson" BOOLEAN NOT NULL,
    "quiz" BOOLEAN NOT NULL,
    "project" BOOLEAN NOT NULL,
    "tag" BOOLEAN NOT NULL,

    CONSTRAINT "CourseContentRequirements_pkey" PRIMARY KEY ("id")
);
