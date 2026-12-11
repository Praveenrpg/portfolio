"use client";
import { useEffect, useRef, type ReactNode } from "react";
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current!.dataset.in = "1"; io.disconnect(); } }, { threshold: 0.2 });
    io.observe(ref.current!); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`translate-y-10 opacity-0 transition duration-700 ease-out data-[in=1]:translate-y-0 data-[in=1]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`}>{children}</div>
  );
}
