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

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    assertSameOrigin(request);
    const { id } = await context.params;
    const input = await readJson(request, productAdminSchema);
    const prisma = await getPrisma();
    const category = await prisma.category.findUnique({
      where: { slug: input.categorySlug },
      select: { id: true },
    });
    if (!category) throw new ApiError("Choose an existing category.", 400);

    const product = await prisma.product.update({
      where: { id },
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
    return privateJson({ product });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return apiErrorResponse(new ApiError("The SKU or URL slug is already in use.", 409));
    }
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return apiErrorResponse(new ApiError("Product not found.", 404));
    }
    return apiErrorResponse(error);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    if (!(await requireAdmin())) throw new ApiError("Administrator access required.", 403);
    assertSameOrigin(request);
    const { id } = await context.params;
    const prisma = await getPrisma();
    const result = await prisma.product.updateMany({
      where: { id },
      data: { active: false },
    });
    if (result.count === 0) throw new ApiError("Product not found.", 404);
    return privateJson({ success: true });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
