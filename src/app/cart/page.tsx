import CartView from "@/components/cart/CartView";
import Container from "@/components/ui/Container";

export default function CartPage() {
  return (
    <main className="py-10">
      <Container>
        <h1 className="mb-7 text-3xl font-bold text-slate-950">Your cart</h1>
        <CartView />
      </Container>
    </main>
  );
}
