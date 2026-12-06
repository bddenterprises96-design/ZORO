import { connection } from "next/server";
import { Prisma } from "@prisma/client";
import {
  apiErrorResponse,
  ApiError,
  assertSameOrigin,
  privateJson,
  readJson,
} from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { SITE_NAME } from "@/lib/constants";
import { getPrisma } from "@/lib/db";
import { productAdminSchema } from "@/lib/validation";

export async function GET() {
  await connection();
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    const prisma = await getPrisma();
    const products = await prisma.product.findMany({
      include: { category: { select: { name: true, slug: true } } },
      orderBy: { updatedAt: "desc" },
    });
    return privateJson({ products });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    assertSameOrigin(request);
    const input = await readJson(request, productAdminSchema);
    const prisma = await getPrisma();
    const category = await prisma.category.findUnique({
      where: { slug: input.categorySlug },
      select: { id: true },
    });
    if (!category) throw new ApiError("Choose an existing category.", 400);

    const product = await prisma.product.create({
      data: {
        sku: input.sku,
        slug: input.slug,
        name: input.name,
        description: input.description,
        brand: input.brand || SITE_NAME,
        priceCents: input.priceCents,
        image: input.image,
        stock: input.stock,
        active: input.active,
        categoryId: category.id,
      },
    });
    return privateJson({ product }, { status: 201 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return apiErrorResponse(new ApiError("The SKU or URL slug is already in use.", 409));
    }
    return apiErrorResponse(error);
  }
}
