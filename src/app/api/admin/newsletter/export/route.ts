import { connection } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/db";

function csvCell(value: string) {
  const safeValue = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safeValue.replaceAll('"', '""')}"`;
}

export async function GET() {
  await connection();
  try {
    if (!(await requireAdmin())) {
      throw new ApiError("Administrator access required.", 403);
    }

    const prisma = await getPrisma();
    const subscriptions = await prisma.newsletterSubscription.findMany({
      where: { active: true },
      select: { email: true, consentedAt: true, source: true },
      orderBy: { consentedAt: "desc" },
    });
    const rows = [
      ["email", "consented_at", "source"].map(csvCell).join(","),
      ...subscriptions.map((subscription) =>
        [
          subscription.email,
          subscription.consentedAt.toISOString(),
          subscription.source,
        ]
          .map(csvCell)
          .join(","),
      ),
    ];

    return new Response(rows.join("\r\n"), {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
        "Content-Disposition": 'attachment; filename="newsletter-signups.csv"',
        "Content-Type": "text/csv; charset=utf-8",
      },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
