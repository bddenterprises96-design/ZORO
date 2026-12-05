import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { getCategories } from "@/lib/catalog";

export async function GET() {
  try {
    return NextResponse.json({ categories: await getCategories() });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
