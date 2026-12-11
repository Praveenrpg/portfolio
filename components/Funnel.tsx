/** CSS-only funnel: leads (dots) fall through Awareness, Retargeting, Conversion. */
const stages = [["Awareness", "100%", "bg-blue"], ["Retargeting", "76%", "bg-[#1b44b8]"], ["Conversion", "52%", "bg-mint"]];
const dots = [8, 22, 35, 48, 60, 72, 86, 15, 55, 80];
export default function Funnel() {
  return (
    <div role="img" aria-label="Lead generation funnel: awareness, retargeting, conversion" className="relative rounded-2xl border border-mist/15 bg-mist/5 p-5">
      <p className="mb-4 font-semibold">The funnels I build for course enrolments</p>
      <div className="relative">
        {stages.map(([n, w, c]) => (
          <div key={n} style={{ width: w }} className={`mx-auto my-2 flex h-14 items-center justify-center rounded-lg font-bold text-white ${c}`}>{n}</div>))}
        {dots.map((x, i) => (
          <i key={i} aria-hidden className="lead-dot pointer-events-none absolute top-0 h-2.5 w-2.5 rounded-full bg-sun"
            style={{ left: `${x}%`, animationDelay: `${(i * 0.42).toFixed(2)}s`, ["--dx" as string]: `${(50 - x) * 1.4}px` }} />))}
      </div>
      <small className="mt-3 block text-mist/70">Targeting, creatives and budgets tuned at every stage to lower cost per lead.</small>
    </div>
  );
}
