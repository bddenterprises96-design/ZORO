export default function TopBar() {
  return (
    <div className="bg-slate-100 px-4 py-2 text-center text-[11px] font-medium text-slate-600">
      Dependable tools, parts, and supplies for every workday.
      <span className="mx-2 text-slate-400">|</span>
      <a className="font-semibold text-[#075367] underline underline-offset-2" href="/categories">
        Explore categories
      </a>
    </div>
  );
}
