"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function CartLink() {
  const { itemCount } = useCart();

  return (
    <Link className="flex items-center gap-1 hover:text-[#087b8c]" href="/cart">
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        <circle cx="10" cy="20" r="1.3" fill="currentColor" />
        <circle cx="18" cy="20" r="1.3" fill="currentColor" />
      </svg>
      Cart
      {itemCount > 0 && (
        <span className="ml-1 rounded-full bg-[#087b8c] px-1.5 py-0.5 text-[10px] text-white">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
