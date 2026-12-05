export type Product = {
  id: string;
  sku?: string;
  slug: string;
  name: string;
  description: string;
  brand?: string;
  price: number;
  priceCents?: number;
  categorySlug: string;
  categoryName?: string;
  image: string;
  stock?: number;
};
