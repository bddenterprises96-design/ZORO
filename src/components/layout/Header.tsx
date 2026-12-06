import Image from "next/image";
import Link from "next/link";
import MegaMenu from "@/components/layout/MegaMenu";
import Navigation from "@/components/layout/Navigation";
import TopBar from "@/components/layout/TopBar";
import CartLink from "@/components/layout/CartLink";
import AccountLink from "@/components/layout/AccountLink";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <TopBar />
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-5 px-5 py-4 lg:flex-nowrap lg:px-8">
        <Link aria-label="My Store home" className="shrink-0" href="/">
          <Image src="/logo.svg" alt="My Store" width={145} height={36} priority />
        </Link>
        <Link className="hidden shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-600 sm:flex" href="/account">
          <span className="text-[#087b8c]">●</span> Business account
        </Link>
        <form action="/search" className="order-3 flex min-w-[220px] flex-1 lg:order-none">
          <label className="sr-only" htmlFor="site-search">Search products</label>
          <input
            id="site-search"
            className="h-10 min-w-0 flex-1 rounded-l-md border border-slate-300 px-4 text-sm outline-none placeholder:text-slate-500 focus:border-[#087b8c] focus:ring-2 focus:ring-[#087b8c]/15"
            name="q"
            placeholder="What can we help you find today?"
          />
          <button aria-label="Search" className="grid h-10 w-12 place-items-center rounded-r-md bg-[#075367] text-white transition hover:bg-[#087b8c]">
            <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="2" />
              <path d="m16 16 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
          </button>
        </form>
        <div className="ml-auto flex shrink-0 items-center gap-4 text-[11px] font-semibold text-slate-700">
          <Link className="hidden hover:text-[#087b8c] md:block" href="/products">Product lookup</Link>
          <Link className="hidden hover:text-[#087b8c] md:block" href="/contact">Support</Link>
          <AccountLink />
          <CartLink />
        </div>
      </div>
      <div className="bg-[#075367]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 lg:px-8">
          <Navigation />
          <span className="hidden text-[11px] font-medium text-white/75 lg:block">Business solutions for every industry</span>
        </div>
      </div>
      <MegaMenu />
    </header>
  );
}
