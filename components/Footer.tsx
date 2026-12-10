"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { NAV } from "./Header";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <div className="wrap py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Salty Prana home">
          <Image src="/img/logo-white.png" alt="Salty Prana" width={500} height={500} className="w-[52px] h-[52px] object-contain" />
          <span className="text-[22px] leading-tight">SALTY PRANA</span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-7 gap-y-2" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="nav-link opacity-85 hover:opacity-100 transition-opacity">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="https://www.instagram.com/saltyprana" target="_blank" rel="noreferrer" className="btn btn-glass !py-2.5 !px-5 !text-[15px]">
            Instagram
          </a>
          <a href="https://open.spotify.com/show/36NnDw5cOEC8aWXFCbzOjH" target="_blank" rel="noreferrer" className="btn btn-glass !py-2.5 !px-5 !text-[15px]">
            Podcast
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="border-t border-[var(--cream)]/15 py-3 text-[13px] opacity-70 flex flex-wrap justify-between gap-x-6 gap-y-1">
          <span>© 2026 Salty Prana, Bali, Indonesia</span>
          <span>Ride the waves of life, on and off the mat.</span>
          <span>Yoga Alliance RYS 200, RYS 300, E-RYT 500</span>
        </div>
      </div>
    </footer>
  );
}
