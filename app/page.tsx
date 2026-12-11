import Nav from "@/components/Nav";
import Funnel from "@/components/Funnel";
import CursorType from "@/components/CursorType";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import Magnetic from "@/components/Magnetic";
import Timeline from "@/components/Timeline";
import { stats, services, jobs, skills, certs, contact } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Nav />
      <section className="bg-ink text-mist">
        <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-6 pb-14 pt-28 md:grid-cols-[1.15fr_.85fr] md:px-12">
          <div>
            <p className="font-semibold text-sun">Digital Marketing Specialist and Trainer</p>
            <CursorType as="h1" text="Praveen Kumar R" className="mt-4 font-display text-6xl leading-[1] md:text-8xl" />
            <p className="mt-6 max-w-xl text-lg text-mist/80">I run Meta Ads and SEO campaigns that bring in leads, and I teach digital marketing in practical, project-based classes. 4+ years across EdTech, real estate, FMCG and e-commerce. Based in Coimbatore and Kochi, open to remote work.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic><a href={`mailto:${contact.email}`} className="block rounded-full bg-sun px-7 py-3.5 font-bold text-ink">Email me</a></Magnetic>
              <Magnetic><a href={contact.linkedin} className="block rounded-full border-2 border-mist px-7 py-3.5 font-bold">View LinkedIn</a></Magnetic>
            </div>
          </div>
          <Funnel />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-12">
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map(([p, n, s, l]) => (
            <div key={l} className="border-l-4 border-blue pl-4">
              <dt className="font-display text-4xl font-extrabold md:text-5xl"><CountUp to={n} prefix={p} suffix={s} /></dt>
              <dd className="mt-1 text-sm text-ink/70">{l}</dd>
            </div>))}
        </dl>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
        <CursorType as="h2" text="What I do" className="font-display text-5xl md:text-8xl" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map(([t, d, items], i) => (
            <Reveal key={t} delay={i * 120}>
              <article className="h-full rounded-2xl border border-ink/10 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_0_-8px_#2255E8]">
                <h3 className="font-display text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-ink/70">{d}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-ink/70">{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            </Reveal>))}
        </div>
      </section>

      <section id="experience" className="bg-ink px-6 py-24 text-mist md:px-12">
        <div className="mx-auto max-w-6xl">
          <CursorType as="h2" text="Experience" className="font-display text-5xl md:text-8xl" />
          <Timeline jobs={jobs} />
        </div>
      </section>

      <section id="skills" className="border-b-2 border-ink bg-sun py-8 font-display text-3xl font-semibold md:text-5xl" aria-label="Tools and skills">
        <Marquee items={skills.slice(0, 6)} />
        <Marquee items={skills.slice(6)} reverse className="mt-4 text-blue" />
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-24 md:grid-cols-2 md:px-12">
        <Reveal><div className="h-full rounded-2xl border border-ink/10 bg-white p-7"><h3 className="font-display text-2xl font-bold">Certifications</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/70">{certs.map((c) => <li key={c}>{c}</li>)}</ul></div></Reveal>
        <Reveal delay={140}><div className="h-full rounded-2xl border border-ink/10 bg-white p-7"><h3 className="font-display text-2xl font-bold">Education</h3>
          <p className="mt-4 text-ink/70">B.E. Computer Science and Engineering, KSR College of Technology, Namakkal (2009 to 2013)</p></div></Reveal>
      </section>

      <section id="contact" className="overflow-hidden bg-blue pt-24 text-white">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <CursorType as="h2" text="Let's work together" className="font-display text-6xl leading-[0.95] md:text-9xl" />
          <p className="mt-8 max-w-prose text-lg">Hiring for a marketing role, or want a training session for your team or college?</p>
          <div className="mt-10 flex flex-wrap gap-5">
            <Magnetic><a href={`mailto:${contact.email}`} className="block rounded-full bg-sun px-7 py-3.5 font-bold text-ink">{contact.email}</a></Magnetic>
            <Magnetic><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="block rounded-full border-2 border-white px-7 py-3.5 font-bold">{contact.phone}</a></Magnetic>
            <Magnetic><a href={contact.linkedin} className="block rounded-full border-2 border-white px-7 py-3.5 font-bold">LinkedIn</a></Magnetic>
          </div>
        </div>
        <Marquee items={["Meta Ads", "Google Ads", "SEO", "Training", "Say hello"]} className="mt-24 bg-ink py-5 font-display text-3xl font-semibold text-mist md:text-5xl" />
        <p className="bg-ink px-6 pb-6 text-sm text-mist/60 md:px-12">Praveen Kumar R · Coimbatore and Kochi, India</p>
      </section>
    </main>
  );
}
