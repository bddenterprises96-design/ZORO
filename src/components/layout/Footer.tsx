import Link from "next/link";
import NewsletterForm from "@/components/layout/NewsletterForm";

const footerGroups = [
  { title: "Information", links: ["About us", "Accessibility", "Careers", "Contact", "Privacy policy"] },
  { title: "Shopping", links: ["Brands", "Categories", "My account", "Payments", "Shipping"] },
  { title: "Services", links: ["Customer service", "FAQs", "Net 30 terms", "Order tracking", "Returns"] },
  { title: "Connect", links: ["Customer support", "Contact us", "Business solutions"] },
];

const paymentMethods = [
  { name: "Mastercard", mark: <span aria-hidden="true" className="relative flex w-12 items-center justify-center"><span className="h-5 w-5 rounded-full bg-[#eb001b]" /><span className="-ml-2 h-5 w-5 rounded-full bg-[#f79e1b] mix-blend-multiply" /></span> },
  { name: "Visa", mark: <span aria-hidden="true" className="text-[17px] font-black italic tracking-tight text-[#1434cb]">VISA</span> },
  { name: "PayPal", mark: <span aria-hidden="true" className="text-[14px] font-extrabold italic text-[#003087]">Pay<span className="text-[#009cde]">Pal</span></span> },
  { name: "American Express", mark: <span aria-hidden="true" className="bg-[#2671bd] px-1.5 py-1 text-center text-[8px] font-black leading-[1.05] text-white">AMERICAN<br />EXPRESS</span> },
  { name: "Stripe", mark: <span aria-hidden="true" className="text-[15px] font-bold tracking-tight text-[#635bff]">stripe</span> },
  { name: "Google Pay", mark: <span aria-hidden="true" className="text-[12px] font-semibold"><span className="text-[#4285f4]">G</span> Pay</span> },
  { name: "Apple Pay", mark: <span aria-hidden="true" className="text-[12px] font-semibold tracking-tight text-black">Apple Pay</span> },
  { name: "UnionPay", mark: <span aria-hidden="true" className="rounded-sm bg-gradient-to-r from-[#e53b46] via-[#1476bd] to-[#16865b] px-1.5 py-1 text-[9px] font-bold text-white">UnionPay</span> },
];

const socialLinks = [
  {
    label: "Facebook",
    href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL,
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.6V10H7v3h2.8v8h3.7Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL,
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect height="16" rx="4.5" width="16" x="4" y="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.8" fill="currentColor" r="1" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL,
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3zM9 10h2.9v1.4h.1c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.6V20h-3v-5.1c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20H9z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL,
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9A3 3 0 0 0 3.1 19c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.5v-7l6 3.5z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#172126] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-10 md:grid-cols-[1.4fr_2fr] lg:px-8">
          <div>
            <h2 className="text-lg font-bold">Sign up and save</h2>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">
              Get product news and useful updates for your business.
            </p>
            <NewsletterForm />
            <div className="mt-6">
              <h3 className="text-xs font-bold">Connect with us</h3>
              <ul aria-label="Social media" className="mt-3 flex gap-3">
                {socialLinks.map(({ label, href, icon }) => (
                  <li key={label}>
                    {href ? (
                      <a
                        aria-label={label}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-white/75 transition hover:border-white hover:bg-white/10 hover:text-white"
                        href={href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {icon}
                      </a>
                    ) : (
                      <span
                        aria-label={`${label} profile link not configured`}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-white/75"
                        role="img"
                        title={`Set NEXT_PUBLIC_SOCIAL_${label.toUpperCase()}_URL to add your profile link`}
                      >
                        {icon}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-bold">{group.title}</h3>
                <ul className="mt-3 space-y-2">
                  {group.links.map((item) => (
                    <li key={item}>
                      <Link className="text-[11px] text-white/65 hover:text-white hover:underline" href={item === "Contact" || item === "Contact us" || item === "Customer support" ? "/contact" : item === "About us" ? "/about" : item === "My account" ? "/account" : item === "Categories" ? "/categories" : "/products"}>{item}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
          <div>
            <h2 className="text-xs font-bold">Payment methods</h2>
            <p className="mt-1 text-[10px] text-white/55">Shown for reference. Demo checkout does not process payments.</p>
          </div>
          <ul aria-label="Payment methods shown" className="flex flex-wrap items-center gap-2">
            {paymentMethods.map(({ name, mark }) => (
              <li
                aria-label={name}
                className="grid h-9 min-w-[58px] place-items-center rounded bg-white px-2"
                key={name}
                role="img"
              >
                {mark}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-6 py-4 text-[10px] text-white/55 lg:px-8">
        <span>© ORVIK. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/about">Terms & conditions</Link>
          <Link href="/about">Privacy policy</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
