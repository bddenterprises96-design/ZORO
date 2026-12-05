import BestSellers from "@/components/home/BestSellers";
import BusinessBenefits from "@/components/home/BusinessBenefits";
import BuyingGuides from "@/components/home/BuyingGuides";
import BrandSection from "@/components/home/BrandSection";
import CategoryDirectory from "@/components/home/CategoryDirectory";
import CategoryGrid from "@/components/home/CategoryGrid";
import Hero from "@/components/home/Hero";
import MoreCategories from "@/components/home/MoreCategories";
import PromotionalBanner from "@/components/home/PromotionalBanner";
import StoreHighlights from "@/components/home/StoreHighlights";
import AccountDeals from "@/components/home/AccountDeals";
import StoreStory, { ExploreMore } from "@/components/home/StoreStory";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <StoreHighlights />
      <CategoryGrid />
      <CategoryDirectory />
      <BestSellers />
      <MoreCategories />
      <AccountDeals />
      <PromotionalBanner />
      <BrandSection />
      <StoreStory />
      <BusinessBenefits />
      <BuyingGuides />
      <ExploreMore />
      <Link
        aria-label="Send feedback"
        className="fixed right-0 top-1/2 z-40 -translate-y-1/2 rounded-l bg-[#075367] px-2 py-4 text-[10px] font-bold text-white shadow-md transition hover:bg-[#087b8c]"
        href="/contact"
        style={{ writingMode: "vertical-rl" }}
      >
        Feedback
      </Link>
    </main>
  );
}
