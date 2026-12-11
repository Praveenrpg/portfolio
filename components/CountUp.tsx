"use client";
import { useEffect, useRef, useState } from "react";
export default function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      if (reduce) return setN(to);
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1500); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(ref.current!); return () => io.disconnect();
  }, [to]);
  return <b ref={ref} className="tabular-nums">{prefix}{n.toLocaleString("en-IN")}{suffix}</b>;
}
