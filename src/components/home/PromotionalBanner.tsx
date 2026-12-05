import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function PromotionalBanner() {
  return (
    <section className="py-9">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-[#e7f2f3] p-7 sm:p-9">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#087b8c]">A better way to stock your business</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Get your next project started</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Explore dependable tools and workplace essentials, all in one place.
            </p>
          </div>
          <Button href="/products">Shop all products</Button>
        </div>
      </Container>
    </section>
  );
}
