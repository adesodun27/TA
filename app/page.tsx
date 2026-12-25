import fs from 'node:fs';
import path from 'node:path';
import Hero from '@/components/Hero';
import { mocks } from '@/components/Mocks';
import { me, featured, earlier, services, steps, about, stack, now, type Project } from '@/lib/site';

// Checked at build time: a screenshot in public/work/<slug>.jpg replaces the drawn preview.
const shot = (slug: string) => (fs.existsSync(path.join(process.cwd(), 'public', 'work', `${slug}.jpg`)) ? `/work/${slug}.jpg` : null);
const photo = fs.existsSync(path.join(process.cwd(), 'public', 'me.jpg')) ? '/me.jpg' : null;

function ProjectLinks({ p, light = false }: { p: Project; light?: boolean }) {
  if (!p.live && !p.code) return p.note ? <p className={`text-[15px] ${light ? 'text-paper/70' : 'text-ink/65'}`}>{p.note}</p> : null;
  return (
    <div className="flex flex-wrap gap-3">
      {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn-dark">View live project</a>}
      {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="btn-outline">View GitHub repo</a>}
    </div>
  );
}

function Browser({ src, alt, href }: { src: string; alt: string; href: string | null }) {
  const img = (
    <div className="overflow-hidden rounded-[14px] border border-ink/10 bg-white shadow-[0_24px_48px_-28px_rgba(15,21,64,.45)]">
      <div className="flex items-center gap-1.5 border-b border-ink/10 bg-[#F6F7FB] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7F0]" /><span className="h-2.5 w-2.5 rounded-full bg-[#E5E7F0]" /><span className="h-2.5 w-2.5 rounded-full bg-[#E5E7F0]" />
      </div>
      <div className="aspect-[2/1] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="shot h-full w-full object-cover object-top" />
      </div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer" className="block">{img}</a> : img;
}

export default function Home() {
  const wa = me.whatsapp ? `https://wa.me/${me.whatsapp}?text=${encodeURIComponent('Hi Titilope, I saw your portfolio and I’d like to talk about a project.')}` : null;
  return (
    <main>
      <Hero />

      {/* WORK */}
      <section id="work" className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-10 sm:pt-32" aria-labelledby="work-h">
        <div className="max-w-[60ch]">
          <h2 id="work-h" className="h2">Things I’ve built</h2>
          <p className="mt-4 text-lg text-ink/75">Apps I use and run today, then the projects where I learned.</p>
        </div>

        <ul className="mt-14 space-y-20 sm:space-y-28">
          {featured.map((p, i) => {
            const img = shot(p.slug);
            const Mock = mocks[p.slug];
            return (
              <li key={p.slug} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <div className={`prow relative overflow-hidden rounded-[22px] px-4 py-12 sm:px-6 sm:py-14 ${i % 2 ? 'md:order-2' : ''} ${p.slug === 'tunza' ? 'bg-[#F7DCD3]' : p.slug === 'menu' ? 'bg-[#F4E7C2]' : 'bg-[#D9DDF0]'}`}>
                  {img ? <Browser src={img} alt={`${p.name} screenshot`} href={p.live} /> : Mock ? <div className="mock"><Mock /></div> : null}
                </div>
                <div>
                  <h3 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold leading-tight tracking-tight">{p.name}</h3>
                  <p className="mt-3 text-xl font-medium">{p.what}</p>
                  <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-ink/80">{p.story}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
                  <div className="mt-7"><ProjectLinks p={p} /></div>
                </div>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-28 text-[clamp(1.5rem,2.6vw,1.9rem)] font-bold tracking-tight">Where I learned</h3>
        <p className="mt-2 max-w-[60ch] text-ink/70">Each one taught me something the next one used.</p>
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {earlier.map((p) => {
            const img = shot(p.slug);
            return (
              <li key={p.slug} className="flex flex-col">
                {img && <Browser src={img} alt={`${p.name} screenshot`} href={p.live} />}
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4">
                  <h4 className="text-[22px] font-bold">{p.name}</h4>
                  <span className="text-sm text-ink/60">{p.stack.join(', ')}</span>
                </div>
                <p className="mt-1 text-[16px] text-ink/80"><span className="font-medium text-ink">{p.what}.</span> {p.story}</p>
                <div className="mt-5"><ProjectLinks p={p} /></div>
              </li>
            );
          })}
          <li className="flex flex-col justify-center rounded-[14px] border border-dashed border-ink/25 p-8">
            <h4 className="text-[22px] font-bold">MSA OAU</h4>
            <p className="mt-1 text-ink/80">Website for the Microsoft Student Ambassadors community at OAU.</p>
            <p className="mt-4 text-sm text-ink/60">Link coming soon.</p>
          </li>
        </ul>
      </section>

      {/* SERVICES */}
      <section id="services" className="mt-28 bg-deep text-paper sm:mt-36" aria-labelledby="services-h">
        <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-10 sm:py-32">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-[40ch]">
              <h2 id="services-h" className="h2">What I can build for you</h2>
              <p className="mt-4 text-lg text-paper/75">For businesses, founders and teams. Tell me your budget and I’ll tell you what it can get you.</p>
            </div>
            <a href="#contact" className="btn-primary self-start lg:self-end">Start a project</a>
          </div>

          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map((s) => (
              <li key={s.name} className="rounded-[18px] bg-white/[0.06] p-7 ring-1 ring-white/10">
                <h3 className="text-[22px] font-bold leading-tight">{s.name}</h3>
                <p className="mt-3 text-paper/75">{s.detail}</p>
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[15px]">
                  {s.gets.map((g) => <li key={g} className="flex gap-2.5"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" aria-hidden />{g}</li>)}
                </ul>
              </li>
            ))}
          </ul>

          <h3 className="mt-20 text-2xl font-bold">How it works</h3>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.name} className="border-t-2 border-marigold pt-5">
                <span className="text-[36px] font-bold leading-none text-marigold">{i + 1}</span>
                <h4 className="mt-3 text-xl font-semibold">{s.name}</h4>
                <p className="mt-1.5 text-paper/75">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-[1320px] px-5 py-24 sm:px-10 sm:py-32" aria-labelledby="about-h">
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-indigo">
            {photo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={photo} alt="Titilope Adesodun" className="h-full w-full object-cover" />
            ) : (
              <div className="adire-static grid h-full w-full place-items-center">
                <span className="text-[clamp(4rem,9vw,6rem)] font-bold text-paper">TA</span>
              </div>
            )}
          </div>
          <div className="self-center">
            <h2 id="about-h" className="h2">About me</h2>
            {about.map((t) => <p key={t} className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink/85">{t}</p>)}
            <p className="mt-5 max-w-[60ch] rounded-xl bg-marigold/20 px-4 py-3 text-[16px] leading-relaxed"><span className="font-semibold">Right now:</span> {now}</p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {stack.map((g) => (
                <div key={g.group}>
                  <dt className="text-lg font-bold">{g.group}</dt>
                  <dd className="mt-2 space-y-1 text-ink/80">{g.items.map((x) => <span key={x} className="block">{x}</span>)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative isolate overflow-hidden bg-indigo text-paper" aria-labelledby="contact-h">
        <div className="adire-static absolute inset-0 -z-10 opacity-60" aria-hidden />
        <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-10 sm:py-32">
          <h2 id="contact-h" className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.1] tracking-tight">
            Got a project or a role?<br />Let’s talk.
          </h2>
          <p className="mt-6 max-w-[50ch] text-lg text-paper/80">I usually reply within a day. Tell me what you’re building and when you need it.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${me.email}`} className="btn-primary">Email me</a>
            {wa && <a href={wa} target="_blank" rel="noreferrer" className="btn-ghost">Chat on WhatsApp</a>}
            <a href={me.resume} target="_blank" rel="noreferrer" className="btn-ghost">See my résumé</a>
          </div>
          <p className="mt-6 text-paper/70">Or write to <a className="underline decoration-marigold underline-offset-4" href={`mailto:${me.email}`}>{me.email}</a></p>
        </div>
        <footer className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 py-7 text-sm text-paper/70">
            <span>Titilope Adesodun, {me.place}</span>
            <nav aria-label="Social" className="flex gap-5">
              <a className="hover:text-paper" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="hover:text-paper" href={me.x} target="_blank" rel="noreferrer">X</a>
              <a className="hover:text-paper" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
            </nav>
          </div>
        </footer>
      </section>
    </main>
  );
}
