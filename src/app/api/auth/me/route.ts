import { connection, NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  await connection();
  try {
    return NextResponse.json({ user: await getCurrentUser() });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
