import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import AddToCartButton from "@/components/cart/AddToCartButton";

export default function ProductCard({
  product,
  compact = false,
  showAddToCart = false,
}: {
  product: Product;
  compact?: boolean;
  showAddToCart?: boolean;
}) {
  return (
    <article className={`overflow-hidden border border-slate-200 bg-white ${compact ? "rounded-sm" : "rounded-md"}`}>
      <Link href={`/product/${product.slug}`}>
        <div className={`relative bg-slate-50 ${compact ? "aspect-square" : "aspect-[4/3]"}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-2"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className={compact ? "p-3" : "p-5"}>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[#087b8c]">Shop supplies</p>
          <h3 className={`mt-1 font-bold leading-snug text-slate-900 ${compact ? "line-clamp-2 min-h-9 text-xs" : "text-sm"}`}>{product.name}</h3>
          {!compact && <p className="mt-2 text-xs leading-relaxed text-slate-600">{product.description}</p>}
          <p className={`mt-3 font-bold text-[#075367] ${compact ? "text-sm" : "text-base"}`}>
            {formatPrice(product.price)}
          </p>
          <span className="mt-3 inline-flex w-full items-center justify-center rounded border border-[#075367] px-3 py-1.5 text-[11px] font-bold text-[#075367] transition hover:bg-[#075367] hover:text-white">
            View details
          </span>
        </div>
      </Link>
      {showAddToCart && (
        <div className={compact ? "px-3 pb-3" : "px-5 pb-5"}>
          <AddToCartButton
            disabled={product.stock === 0}
            productSlug={product.slug}
          />
        </div>
      )}
    </article>
  );
}
