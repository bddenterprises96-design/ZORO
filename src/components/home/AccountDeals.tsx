import Link from "next/link";
import Container from "@/components/ui/Container";

export default function AccountDeals() {
  return (
    <section className="py-8">
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col items-start justify-center rounded-md border border-[#075367] bg-white p-6">
            <h2 className="text-xl font-bold">Create an account</h2>
            <ul className="mt-3 space-y-1 text-[12px] text-slate-600">
              <li>✓ Explore products by category</li>
              <li>✓ Review product details and pricing</li>
              <li>✓ Find help through customer support</li>
            </ul>
            <Link className="mt-5 w-full rounded bg-[#075367] px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-[#087b8c]" href="/account">Create account</Link>
          </div>
          <Link className="group relative flex min-h-48 items-center overflow-hidden rounded-md bg-[#062f3a] p-7 text-white" href="/products">
            <div className="relative z-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">Featured for your business</p>
              <h2 className="mt-2 max-w-xs text-2xl font-extrabold">Find the supplies for your next job</h2>
              <p className="mt-2 text-sm text-white/70">Shop now <span aria-hidden="true">→</span></p>
            </div>
            <svg aria-hidden="true" className="absolute right-8 h-28 w-28 text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,.7)] transition-transform group-hover:rotate-12" fill="none" viewBox="0 0 100 100">
              <path d="M37 9h43v43L48 84 15 51 37 9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="5" />
              <circle cx="62" cy="30" r="5" fill="currentColor" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}
