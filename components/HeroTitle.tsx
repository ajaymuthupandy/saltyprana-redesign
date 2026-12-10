"use client";
import { Fragment, useEffect, useRef } from "react";

type Props = { text: string; className?: string; style?: React.CSSProperties };

/** Hero title whose letters follow the pointer: each letter is pulled toward the cursor,
 *  stronger the closer it is, with nearer letters reacting first so the motion ripples across the word. */
export default function HeroTitle({ text, className = "", style }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h1 = ref.current;
    const sec = h1?.closest("section") as HTMLElement | null;
    if (!h1 || !sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const els = Array.from(h1.querySelectorAll<HTMLSpanElement>(".fl"));
    const st = els.map(() => ({ x: 0, y: 0, r: 0, tx: 0, ty: 0, tr: 0, k: 0.12 }));
    let centers: { cx: number; cy: number }[] = [];
    const measure = () => {
      centers = els.map((el) => ({ cx: el.offsetLeft + el.offsetWidth / 2, cy: el.offsetTop + el.offsetHeight / 2 }));
    };
    measure();

    let raf = 0;
    let running = false;
    const R = 460; // reach in px
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    const tick = () => {
      let moving = false;
      els.forEach((el, i) => {
        const s = st[i];
        s.x += (s.tx - s.x) * s.k;
        s.y += (s.ty - s.y) * s.k;
        s.r += (s.tr - s.r) * s.k;
        if (Math.abs(s.tx - s.x) > 0.05 || Math.abs(s.ty - s.y) > 0.05 || Math.abs(s.tr - s.r) > 0.05) moving = true;
        el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${s.r.toFixed(2)}deg)`;
      });
      if (moving) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const move = (e: PointerEvent) => {
      const r = h1.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      let nearest = 0;
      let best = Infinity;
      centers.forEach((c, i) => {
        const d = Math.hypot(px - c.cx, py - c.cy);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      centers.forEach((c, i) => {
        const dx = px - c.cx;
        const dy = py - c.cy;
        const f = Math.max(0, 1 - Math.hypot(dx, dy) / R);
        const s = st[i];
        s.tx = clamp(dx * 0.22 * f, 42);
        s.ty = clamp(dy * 0.22 * f, 34);
        s.tr = clamp(dx * 0.035 * f, 12);
        s.k = Math.max(0.05, 0.2 - Math.abs(i - nearest) * 0.018); // ripple: farther letters lag
      });
      kick();
    };
    const leave = () => {
      st.forEach((s, i) => {
        s.tx = s.ty = s.tr = 0;
        s.k = 0.08 + (i % 3) * 0.015;
      });
      kick();
    };

    sec.addEventListener("pointermove", move);
    sec.addEventListener("pointerleave", leave);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(raf);
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const words = text.split(" ");
  return (
    <h1 ref={ref} className={`relative ${className}`} style={style} aria-label={text}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? " " : null}
          <span aria-hidden className="inline-block whitespace-nowrap">
            {[...w].map((c, ci) => (
              <span key={ci} className="fl inline-block will-change-transform">
                {c}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
