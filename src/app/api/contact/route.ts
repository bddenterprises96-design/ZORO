import { NextResponse } from "next/server";
import { apiErrorResponse, readJson } from "@/lib/api";
import { getPrisma } from "@/lib/db";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const input = await readJson(request, contactSchema);
    const prisma = await getPrisma();
    const requestRecord = await prisma.contactRequest.create({
      data: { ...input, email: input.email.toLowerCase() },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json(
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
