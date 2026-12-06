import { connection } from "next/server";
import { apiErrorResponse, privateJson } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  await connection();
  try {
    return privateJson({ user: await getCurrentUser() });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
