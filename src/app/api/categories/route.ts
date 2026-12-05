import { connection, NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { getCategories } from "@/lib/catalog";

export async function GET() {
  await connection();
  try {
    return NextResponse.json({ categories: await getCategories() });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
