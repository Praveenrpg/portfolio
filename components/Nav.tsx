const links = [["Work", "#work"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]];
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-ink/90 px-4 py-3 text-mist backdrop-blur md:px-12 md:py-4">
      <a href="#" className="font-display text-base font-bold md:text-lg">Praveen Kumar R</a>
      <nav className="flex gap-3 text-xs md:gap-6 md:text-sm">{links.map(([l, h]) => <a key={h} href={h} className="hover:underline">{l}</a>)}</nav>
    </header>
  );
}
