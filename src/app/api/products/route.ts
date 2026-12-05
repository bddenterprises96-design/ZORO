import { connection, NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";
import { apiErrorResponse } from "@/lib/api";

export async function GET(request: Request) {
  await connection();
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim().toLowerCase();
    const category = searchParams.get("category")?.trim().toLowerCase();
    const products = await getProducts();
    const filtered = products.filter((product) => {
      const matchesQuery =
        !query ||
        [product.name, product.sku, product.brand, product.description]
          .filter(Boolean)
          .some((value) => value?.toLowerCase().includes(query));
      const matchesCategory = !category || product.categorySlug === category;
      return matchesQuery && matchesCategory;
    });

    return NextResponse.json({ products: filtered });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
