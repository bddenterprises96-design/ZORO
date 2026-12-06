import "server-only";

import { createHash } from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { ApiError } from "@/lib/api";

export async function enforceRateLimit(
  request: Request,
  action: string,
  limit: number,
  windowSeconds: number,
) {
  const clientIp = request.headers.get("cf-connecting-ip")?.trim() || "local";
  const bucketKey = createHash("sha256")
    .update(`${action}:${clientIp}`)
    .digest("hex");
  const now = Math.floor(Date.now() / 1000);
  const windowStartedAt = Math.floor(now / windowSeconds) * windowSeconds;
  const { env } = await getCloudflareContext({ async: true });

  if (!env.DB) {
    throw new Error('The Cloudflare D1 binding "DB" is not configured.');
  }

  await env.DB.prepare(
    'DELETE FROM "ApiRateLimit" WHERE "windowStartedAt" < ?',
  )
    .bind(now - 86_400)
    .run();
  const row = await env.DB.prepare(
    `INSERT INTO "ApiRateLimit" ("bucketKey", "windowStartedAt", "attempts")
     VALUES (?, ?, 1)
     ON CONFLICT("bucketKey") DO UPDATE SET
       "attempts" = CASE
         WHEN "ApiRateLimit"."windowStartedAt" = excluded."windowStartedAt"
         THEN "ApiRateLimit"."attempts" + 1
         ELSE 1
       END,
       "windowStartedAt" = excluded."windowStartedAt"
     RETURNING "attempts", "windowStartedAt"`,
  )
    .bind(bucketKey, windowStartedAt)
    .first<{ attempts: number; windowStartedAt: number }>();

  if (
    !row ||
    !Number.isSafeInteger(row.attempts) ||
    !Number.isSafeInteger(row.windowStartedAt)
  ) {
    throw new Error("The API rate limit could not be recorded.");
  }

  if (row.attempts > limit) {
    const retryAfter = Math.max(
      1,
      row.windowStartedAt + windowSeconds - now,
    );
    throw new ApiError("Too many requests. Please try again later.", 429, {
      "Retry-After": String(retryAfter),
    });
  }
}
