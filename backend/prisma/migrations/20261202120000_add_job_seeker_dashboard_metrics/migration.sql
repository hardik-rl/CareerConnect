ALTER TYPE "ApplicationStatus" ADD VALUE 'INTERVIEW';

CREATE TABLE "saved_jobs" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "saved_jobs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "profile_views" (
    "id" TEXT NOT NULL,
    "profileUserId" TEXT NOT NULL,
    "viewerUserId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profile_views_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "saved_jobs_userId_jobId_key" ON "saved_jobs"("userId", "jobId");
CREATE INDEX "saved_jobs_userId_idx" ON "saved_jobs"("userId");
CREATE INDEX "saved_jobs_jobId_idx" ON "saved_jobs"("jobId");
CREATE INDEX "profile_views_profileUserId_idx" ON "profile_views"("profileUserId");
CREATE INDEX "profile_views_viewerUserId_idx" ON "profile_views"("viewerUserId");

ALTER TABLE "saved_jobs"
    ADD CONSTRAINT "saved_jobs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "saved_jobs_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "jobs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "profile_views"
    ADD CONSTRAINT "profile_views_profileUserId_fkey" FOREIGN KEY ("profileUserId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "profile_views_viewerUserId_fkey" FOREIGN KEY ("viewerUserId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
