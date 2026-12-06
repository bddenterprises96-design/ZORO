CREATE TABLE "ApiRateLimit" (
    "bucketKey" TEXT NOT NULL PRIMARY KEY,
    "windowStartedAt" INTEGER NOT NULL,
    "attempts" INTEGER NOT NULL
);

CREATE INDEX "ApiRateLimit_windowStartedAt_idx" ON "ApiRateLimit"("windowStartedAt");
