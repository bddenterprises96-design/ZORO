import Container from "@/components/ui/Container";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#075367] py-16 text-white">
        <Container>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">About My Store</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Practical supplies for the work you do.
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-white/80">
            My Store helps makers, tradespeople, and homeowners find tools and
            everyday supplies for projects at work, at home, and everywhere in between.
          </p>
        </Container>
      </section>
      <section className="py-12">
        <Container>
          <h2 className="text-2xl font-bold text-slate-950">A straightforward way to shop</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              ["Explore by category", "Find equipment and essentials organized around the jobs they support."],
              ["Compare product details", "Review clear descriptions, current pricing, and stock information before adding items."],
              ["Keep orders together", "Use an account to see your order history and keep track of purchases."],
            ].map(([title, description]) => (
              <article className="rounded-lg border border-slate-200 bg-white p-6" key={title}>
                <h3 className="font-bold text-[#075367]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-md bg-[#075367] px-5 py-3 text-sm font-bold text-white hover:bg-[#087b8c]" href="/products">Browse products</Link>
            <Link className="rounded-md border border-[#075367] px-5 py-3 text-sm font-bold text-[#075367]" href="/contact">Contact support</Link>
          </div>
      </Container>
      </section>
    </main>
  );
}
