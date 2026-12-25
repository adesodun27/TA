'use client';
import { useEffect, useRef } from 'react';
import { ear, clap } from '@/lib/ear';
import { me } from '@/lib/site';

/**
 * A plain hero: name, role, one line about the work, two buttons.
 * The only movement is the adire dot pattern behind it: dots light up near the pointer,
 * swell with sound in the room, and send a gold ring out on every clap or tap.
 * The mic starts by itself when the page opens (the browser asks first). If it's blocked, nothing changes.
 */
export default function Hero() {
  useEffect(() => {
    if (!ear) return;
    const onEarClap = (e: Event) => clap(undefined, undefined, (e as CustomEvent).detail.strength);
    ear.addEventListener('clap', onEarClap);
    ear.start();
    return () => ear.removeEventListener('clap', onEarClap);
  }, []);

  return (
    <section id="top" className="relative isolate overflow-hidden bg-indigo text-paper" aria-labelledby="hero-h"
      onClick={(e) => { if (!(e.target as HTMLElement).closest('a')) clap(e.clientX, e.clientY, 0.8); }}>
      <Adire />
      <div className="relative mx-auto flex min-h-[88svh] max-w-[1200px] flex-col px-5 pb-12 pt-5 sm:px-10">
        <Nav />
        <div className="flex flex-1 flex-col justify-center py-16">
          <p className="flex items-center gap-2 text-[15px] text-paper/75">
            <span className="h-2 w-2 rounded-full bg-marigold" aria-hidden />
            Available for freelance work and internships
          </p>
          <h1 id="hero-h" className="mt-5 max-w-[18ch] text-[clamp(2.4rem,5.5vw,4rem)] font-bold leading-[1.08] tracking-tight">
            Hi, I’m {me.name}.
          </h1>
          <p className="mt-4 text-[clamp(1.15rem,2vw,1.4rem)] font-medium text-paper/90">{me.role}.</p>
          <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-paper/75">{me.pitch}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">See my work</a>
            <a href="#services" className="btn-ghost">What I can build for you</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Nav() {
  return (
    <header className="flex items-center justify-between gap-4">
      <a href="#top" className="text-[24px] font-bold tracking-tight" aria-label="Titilope Adesodun, back to top">TA</a>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
        <a className="navlink hidden md:inline-block" href="#work">Work</a>
        <a className="navlink hidden md:inline-block" href="#services">Services</a>
        <a className="navlink hidden md:inline-block" href="#about">About</a>
        <a className="pill-ghost ml-2 hidden sm:inline-flex" href={me.resume} target="_blank" rel="noreferrer">Résumé</a>
        <a className="pill-primary" href="#contact">Contact me</a>
      </nav>
    </header>
  );
}

/** Adire, the indigo resist-dyed cloth from south-west Nigeria, drawn as dots. */
function Adire() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, mx = -9999, my = -9999;
    const rings: { x: number; y: number; t: number; s: number }[] = [];
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw();
    };
    const onClap = (e: Event) => {
      const d = (e as CustomEvent).detail as { x?: number; y?: number; strength?: number };
      const r = cv.getBoundingClientRect();
      rings.push({ x: d.x !== undefined ? d.x - r.left : w * 0.3, y: d.y !== undefined ? d.y - r.top : h * 0.5, t: performance.now(), s: d.strength ?? 0.8 });
      if (rings.length > 6) rings.shift();
    };
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -9999; };

    const STEP = 26;
    const draw = () => {
      const now = performance.now();
      const loud = ear?.state === 'on' ? ear.level : 0;
      g.clearRect(0, 0, w, h);
      for (let y = STEP / 2; y < h; y += STEP) {
        const row = Math.round(y / STEP);
        for (let x = (row % 2 ? STEP : STEP / 2); x < w; x += STEP) {
          let lit = 0;
          for (const k of rings) {
            const age = (now - k.t) / 1000, radius = age * 900, d = Math.hypot(x - k.x, y - k.y);
            lit = Math.max(lit, k.s * Math.max(0, 1 - age / 1.6) * Math.exp(-Math.pow((d - radius) / 46, 2)));
          }
          const near = Math.exp(-(Math.pow(x - mx, 2) + Math.pow(y - my, 2)) / (2 * 90 * 90));
          const r = 1.4 + loud * 2.4 + lit * 4 + near * 1.8;
          g.fillStyle = lit > 0.08 ? `rgba(242,183,5,${0.25 + lit * 0.7})`
            : near > 0.15 ? `rgba(242,183,5,${0.12 + near * 0.45})`
            : `rgba(160,176,255,${0.12 + loud * 0.3})`;
          g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        }
      }
      while (rings.length && now - rings[0].t > 1700) rings.shift();
    };
    const frame = () => { draw(); raf = requestAnimationFrame(frame); };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('ta:clap', onClap);
    const host = cv.parentElement!;
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    if (!still) frame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('ta:clap', onClap);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
