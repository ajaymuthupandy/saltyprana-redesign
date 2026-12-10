"use client";
import Image from "next/image";

import { useState } from "react";

type Props = {
  img: string;
  title: string;
  sub?: string;
  lines?: string[];
  points?: string[];
  cta?: { href: string; label: string };
  quote?: { text: string; name: string };
  className?: string;
};

export default function FlipCard({ img, title, sub, lines = [], points = [], cta, quote, className = "" }: Props) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`flip ${flipped ? "is-flipped" : ""} ${className}`}
      onClick={(e) => !(e.target as HTMLElement).closest("a") && setFlipped((f) => !f)}
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setFlipped((f) => !f)}
      aria-label={`${title}: tap to see details`}
    >
      <div className="flip-inner">
        <div className="flip-face">
          <Image src={img} alt={title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(36,26,16,0.75)] via-[rgba(36,26,16,0.1)] to-transparent" />
          <div className="absolute inset-x-3 bottom-3 glass p-4 text-[var(--white)]">
            <h3 className="h3">{title}</h3>
            {sub && <p className="m-0 mt-1 text-[15px] opacity-90">{sub}</p>}
          </div>
        </div>
        <div className="flip-face flip-back">
          <Image src={img} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover scale-110 blur-[2px]" aria-hidden />
          <div className="absolute inset-0 bg-[rgba(58,44,30,0.45)]" />
          <div className="absolute inset-3 glass p-5 flex flex-col text-[var(--white)]">
            <h3 className="h3">{title}</h3>
            {quote && (
              <figure className="m-0 mt-3 flex flex-col gap-3 flex-1 justify-center">
                <p className="m-0 text-[13px] tracking-[0.2em]">★★★★★</p>
                <blockquote className="m-0 text-[clamp(17px,1.35vw,21px)] leading-snug">“{quote.text}”</blockquote>
                <figcaption className="text-[15px] opacity-85">{quote.name}</figcaption>
              </figure>
            )}
            {lines.length > 0 && (
              <ul className="list-none p-0 m-0 mt-3 flex flex-col gap-1.5">
                {lines.map((l) => (
                  <li key={l} className="text-[17px] border-b border-white/25 pb-1.5">
                    {l}
                  </li>
                ))}
              </ul>
            )}
            {points.length > 0 && (
              <ul className="list-none p-0 m-0 mt-3 flex flex-col gap-1 text-[15px] opacity-90">
                {points.map((p) => (
                  <li key={p}>✦ {p}</li>
                ))}
              </ul>
            )}
            {cta && (
              <a href={cta.href} className="btn btn-cream mt-auto self-start !py-3 !px-5 !text-[14px]">
                {cta.label} <span className="arr">→</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
