import Link from "next/link";
import QuickOrderForm from "@/components/cart/QuickOrderForm";
import Container from "@/components/ui/Container";

export default function QuickOrderPage() {
  return (
    <main className="py-12">
      <Container>
        <h1 className="text-3xl font-bold">Quick order</h1>
        <p className="mt-2 max-w-xl text-slate-600">Add a product directly to your cart using its SKU. Find SKUs on each product detail page.</p>
        <QuickOrderForm />
        <Link className="mt-5 inline-block text-sm font-semibold text-[#087b8c] underline" href="/products">Browse products</Link>
      </Container>
    </main>
  );
}
