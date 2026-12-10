"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import ditherAbout from "./assets/dither-about.svg";
import edgeAbout from "./assets/pixel-edge-about.svg";
import silhouette from "./assets/pixel-silhouette.svg";
import { faq, people, portraitPixels } from "./content";
import styles from "./casehack.module.css";

/** Page root. Turns on scroll-triggered motion once the visitor's preference is known. */
export function MotionRoot({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced) return;
    root.classList.add(styles.motion);
    const targets = root.querySelectorAll("[data-reveal], [data-observe]");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.inView);
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    targets.forEach(target => observer.observe(target));
    return () => {
      observer.disconnect();
      root.classList.remove(styles.motion);
    };
  }, [reduced]);

  return <main id="main-content" ref={ref} className={className}>{children}</main>;
}

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return <ul className={styles.accordion}>
    {faq.items.map((item, i) => {
      const isOpen = open === i;
      const buttonId = `${baseId}-q${i}`;
      const panelId = `${baseId}-a${i}`;
      return <li key={item.q} className={styles.faqItem} data-open={isOpen} data-reveal style={{ "--i": i } as CSSProperties}>
        <h3>
          <button id={buttonId} type="button" className={styles.faqQ} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : i)}>
            {item.q}
            <span className={styles.faqToggle} aria-hidden="true">{isOpen ? "[ – ]" : "[ + ]"}</span>
          </button>
        </h3>
        <div id={panelId} role="region" aria-labelledby={buttonId} className={styles.faqPanel} inert={!isOpen}>
          <div><p className={styles.faqA}>{item.a}</p></div>
        </div>
      </li>;
    })}
  </ul>;
}

const pixelTone = { mint: "142, 224, 188", pale: "214, 255, 234" };

export function PeopleTabs() {
  const [tab, setTab] = useState<(typeof people.tabs)[number]>("JUDGES");
  const [switching, setSwitching] = useState(false);
  const panelId = useId();
  const kind = tab === "JUDGES" ? "JUDGE" : "MENTOR";

  useEffect(() => {
    if (!switching) return;
    const timer = window.setTimeout(() => setSwitching(false), 700);
    return () => window.clearTimeout(timer);
  }, [switching]);

  const select = (next: typeof tab) => {
    if (next === tab) return;
    setTab(next);
    setSwitching(true);
  };

  return <>
    <div className={styles.tabs} role="tablist" aria-label="Show judges or mentors">
      {people.tabs.map(name => <button
        key={name}
        type="button"
        role="tab"
        id={`${panelId}-${name}`}
        aria-selected={tab === name}
        aria-controls={panelId}
        className={styles.tab}
        onClick={() => select(name)}
      >{name}</button>)}
    </div>
    <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${tab}`} className={styles.peopleGrid} data-switching={switching} data-reveal>
      {Array.from({ length: people.slots }, (_, i) => <article key={`${tab}-${i}`} className={styles.personCard} style={{ "--i": i } as CSSProperties}>
        <div className={styles.portrait} aria-hidden="true">
          <Image className={styles.silhouette} src={silhouette} alt="" unoptimized />
          {portraitPixels.map(([left, top, tone, alpha], p) => <span
            key={p}
            className={styles.portraitPixel}
            style={{ left, top, background: `rgba(${pixelTone[tone]}, ${alpha})`, "--d": `${2.4 + (p % 5) * 0.7}s`, "--delay": `${(p * 0.37) % 2.5}s` } as CSSProperties}
          />)}
        </div>
        <div className={styles.personInfo}>
          <h3 className={styles.personName}>{people.placeholder}</h3>
          <p className={styles.personRole}>{`${kind}_0${i + 1} // TBA`}</p>
        </div>
      </article>)}
    </div>
  </>;
}

/* ------------------------------------------------------------------ sound-wave pixel edge
   Replaces the static pixel strip at the bottom of the hero with an equalizer:
   40px columns rise and fall like a sound wave, the dither squares above them
   follow the wave, and both react to the pointer (columns lift, squares scatter).
   Everything is drawn in design pixels (1440 × 400) and scaled to the canvas. */

const FIELD_W = 1440;
const FIELD_H = 400;
const COL = 40;
const CELL = 24;
const PAPER = "#EEF5EF";

function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function SoundWaveEdge() {
  const reduced = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduced) return;

    // Pointer in design px; strength eases in/out so the wave reacts smoothly.
    const pointer = { x: -9999, y: -9999, strength: 0, target: 0 };
    let scale = 1;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      scale = (rect.width / FIELD_W) * dpr;
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const k = FIELD_W / rect.width;
      pointer.x = (event.clientX - rect.left) * k;
      pointer.y = (event.clientY - rect.top) * k;
      // React when the pointer is over the strip or just above it.
      pointer.target = pointer.y > -220 && pointer.y < FIELD_H + 40 && pointer.x > -80 && pointer.x < FIELD_W + 80 ? 1 : 0;
    };
    const onLeave = () => { pointer.target = 0; };

    // Height of the solid wave (in design px from the bottom) at x.
    const waveHeight = (x: number, t: number) => {
      const swell = 0.65 + 0.35 * Math.sin(x * 0.0035 + t * 0.6);
      let h = 96
        + 52 * Math.sin(x * 0.011 - t * 1.7) * swell
        + 26 * Math.sin(x * 0.029 + t * 2.6)
        + 14 * Math.sin(x * 0.067 - t * 4.1);
      if (pointer.strength > 0.001) {
        const dx = x - pointer.x;
        const near = Math.exp(-(dx * dx) / (2 * 110 * 110));
        const vertical = Math.max(0, 1 - Math.max(0, FIELD_H - 40 - pointer.y) / 420);
        h += 150 * near * pointer.strength * (0.35 + 0.65 * vertical) * (0.85 + 0.15 * Math.sin(t * 9 + x * 0.05));
      }
      return Math.max(COL, Math.min(FIELD_H - 40, h));
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      pointer.strength += (pointer.target - pointer.strength) * 0.08;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.fillStyle = PAPER;

      // Solid equalizer columns, stepped to the 40px pixel grid.
      const tops: number[] = [];
      for (let x = 0; x < FIELD_W; x += COL) {
        const h = Math.max(COL, Math.round(waveHeight(x + COL / 2, t) / COL) * COL);
        const top = FIELD_H - h;
        tops.push(top);
        ctx.fillRect(x, top, COL, h + 1);
      }

      // Dither squares: denser and bigger the closer they sit to the wave.
      for (let cx = 0; cx < FIELD_W; cx += CELL) {
        const crest = FIELD_H - waveHeight(cx + CELL / 2, t);
        const colTop = tops[Math.floor((cx + CELL / 2) / COL)] ?? FIELD_H;
        for (let cy = 0; cy < FIELD_H; cy += CELL) {
          const centerY = cy + CELL / 2;
          if (centerY > colTop - 4) break;
          const gap = crest - centerY;
          if (gap < -CELL || gap > 230) continue;
          const density = 1 - Math.max(0, gap) / 230;
          const seed = hash(cx, cy);
          // A slow shimmer: each square re-rolls a few times a second.
          const roll = hash(seed * 97, Math.floor(t * 2.5 + seed * 7));
          if (roll > Math.pow(density, 1.6)) continue;
          let size = 5 + 18 * density;
          let px = cx + CELL / 2;
          let py = centerY;
          if (pointer.strength > 0.001) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.hypot(dx, dy) || 1;
            const push = Math.max(0, 1 - dist / 170);
            const amount = push * push * 34 * pointer.strength;
            px += (dx / dist) * amount;
            py += (dy / dist) * amount;
            size *= 1 - push * 0.35 * pointer.strength;
          }
          ctx.fillRect(Math.round(px - size / 2), Math.round(py - size / 2), Math.round(size), Math.round(size));
        }
      }
      frame = visible ? requestAnimationFrame(draw) : 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });

    resize();
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return <div className={styles.waveField}>
    {reduced
      ? <>
        <Image src={ditherAbout} alt="" className={`${styles.abs} ${styles.dither} ${styles.ditherAbout}`} unoptimized />
        <Image src={edgeAbout} alt="" className={`${styles.abs} ${styles.dither} ${styles.edgeAbout}`} unoptimized />
      </>
      : <canvas ref={canvasRef} className={styles.waveCanvas} />}
  </div>;
}

/* ------------------------------------------------------------------ letter glitch background
   A grid of characters that keep swapping letters and colours (after React Bits'
   "Letter Glitch"), drawn behind the hero art. Only cells that change are
   redrawn, and it pauses off-screen. Reduced motion gets a single still frame. */

const GLITCH_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>,0123456789";
const GLITCH_COLORS: [number, number, number][] = [[43, 107, 80], [142, 224, 188], [141, 145, 239]];
const GLYPH_W = 14;
const GLYPH_H = 22;

type Glyph = { char: string; from: [number, number, number]; to: [number, number, number]; progress: number };

export function LetterGlitch() {
  const reduced = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const pick = <T,>(list: readonly T[] | string) => list[Math.floor(Math.random() * list.length)] as T;
    let cols = 0;
    let rows = 0;
    let cellW = GLYPH_W;
    let cellH = GLYPH_H;
    let glyphs: Glyph[] = [];
    let frame = 0;
    let visible = true;
    let last = 0;
    const font = getComputedStyle(canvas).getPropertyValue("--glitch-font").trim() || "monospace";

    const drawCell = (i: number) => {
      const g = glyphs[i];
      const x = (i % cols) * cellW;
      const y = Math.floor(i / cols) * cellH;
      const p = Math.min(1, g.progress);
      const c = g.from.map((v, k) => Math.round(v + (g.to[k] - v) * p));
      ctx.clearRect(x, y, cellW, cellH);
      ctx.fillStyle = `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
      ctx.fillText(g.char, x + cellW / 2, y + cellH / 2);
    };

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const unit = (rect.width / 1440) * dpr;
      cellW = GLYPH_W * unit;
      cellH = GLYPH_H * unit;
      cols = Math.ceil(canvas.width / cellW);
      rows = Math.ceil(canvas.height / cellH);
      glyphs = Array.from({ length: cols * rows }, () => {
        const color = pick(GLITCH_COLORS);
        return { char: pick(GLITCH_CHARS), from: color, to: color, progress: 1 };
      });
      ctx.font = `${Math.round(18 * unit)}px ${font}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      glyphs.forEach((_, i) => drawCell(i));
    };

    const tick = (now: number) => {
      if (now - last > 60) {
        last = now;
        const count = Math.max(1, Math.floor(glyphs.length * 0.04));
        for (let n = 0; n < count; n++) {
          const g = glyphs[Math.floor(Math.random() * glyphs.length)];
          if (!g) continue;
          const p = Math.min(1, g.progress);
          g.from = g.from.map((v, k) => Math.round(v + (g.to[k] - v) * p)) as [number, number, number];
          g.to = pick(GLITCH_COLORS);
          g.char = pick(GLITCH_CHARS);
          g.progress = 0;
        }
      }
      for (let i = 0; i < glyphs.length; i++) {
        if (glyphs[i].progress < 1) {
          glyphs[i].progress += 0.06;
          drawCell(i);
        }
      }
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    setup();
    if (reduced) return;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(() => setup());
    resizeObserver.observe(canvas);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className={styles.letterGlitch} aria-hidden="true" />;
}
