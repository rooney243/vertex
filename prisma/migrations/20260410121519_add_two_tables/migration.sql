-- CreateTable
CREATE TABLE "DiscussQues" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "imageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DiscussQues_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DiscussAns" (
    "id" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "imageUrl" TEXT,
    "questionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DiscussAns_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "DiscussAns" ADD CONSTRAINT "DiscussAns_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "DiscussQues"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
