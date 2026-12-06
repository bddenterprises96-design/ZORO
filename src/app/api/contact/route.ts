import {
  apiErrorResponse,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { getPrisma } from "@/lib/db";
import { enforceRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await enforceRateLimit(request, "contact", 5, 600);
    const input = await readJson(request, contactSchema);
    const prisma = await getPrisma();
    const requestRecord = await prisma.contactRequest.create({
      data: { ...input, email: input.email.toLowerCase() },
      select: { id: true, createdAt: true },
    });

    return privateJson(
      {
        request: requestRecord,
        message: "Thanks for contacting us. Your message has been received.",
      },
      { status: 201 },
    );
  } catch (error) {
    return apiErrorResponse(error);
  }
}
