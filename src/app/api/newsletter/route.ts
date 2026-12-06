import {
  apiErrorResponse,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { getPrisma } from "@/lib/db";
import { enforceRateLimit } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "newsletter-signup", 5, 3600);
    const input = await readJson(request, newsletterSchema);
    const prisma = await getPrisma();

    await prisma.newsletterSubscription.upsert({
      where: { email: input.email.toLowerCase() },
      create: {
        email: input.email.toLowerCase(),
        consentedAt: new Date(),
        source: "FOOTER",
      },
      update: {
        active: true,
        consentedAt: new Date(),
      },
    });

    return privateJson(
      {
        message:
          "Your signup has been saved. Automated newsletter emails are not enabled yet.",
      },
      { status: 202 },
    );
  } catch (error) {
    return apiErrorResponse(error);
  }
}
