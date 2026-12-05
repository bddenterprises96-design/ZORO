import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { destroyUserSession } from "@/lib/auth";

export async function POST() {
  try {
    await destroyUserSession();
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
