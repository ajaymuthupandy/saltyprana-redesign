"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

function headerOffset() {
  const h = document.querySelector(".site-header") as HTMLElement | null;
  return h ? h.offsetHeight : 0;
}

export function scrollToHash(hash: string, immediate = false) {
  const id = hash.replace("#", "");
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - headerOffset();
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.2 });
  else window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
}

/* Clip-path shapes: [from, to] */
const CLIPS: Record<string, [string, string]> = {
  up: ["inset(100% 0% 0% 0% round 22px)", "inset(0% 0% 0% 0% round 22px)"],
  down: ["inset(0% 0% 100% 0% round 22px)", "inset(0% 0% 0% 0% round 22px)"],
  left: ["inset(0% 100% 0% 0% round 22px)", "inset(0% 0% 0% 0% round 22px)"],
  right: ["inset(0% 0% 0% 100% round 22px)", "inset(0% 0% 0% 0% round 22px)"],
  circle: ["circle(0% at 50% 50%)", "circle(75% at 50% 50%)"],
  curtain: ["polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)", "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"],
  diagonal: ["polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)", "polygon(0% 0%, 200% 0%, 0% 200%, 0% 0%)"],
  frame: ["inset(14% 18% 14% 18% round 40px)", "inset(0% 0% 0% 0% round 22px)"],
  text: ["inset(0% 0% 100% 0%)", "inset(0% 0% -20% 0%)"],
};

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Smooth scroll
    let raf: ((t: number) => void) | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    // Anchor clicks land exactly under the header
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.hash || url.pathname !== location.pathname) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      scrollToHash(url.hash);
    };
    document.addEventListener("click", onClick);
    if (location.hash) setTimeout(() => scrollToHash(location.hash, true), 150);

    const ctx = gsap.context(() => {
      if (reduce) return;

      // One-shot clip-path reveals: data-cr="up|down|left|right|circle|curtain|diagonal|frame|text"
      gsap.utils.toArray<HTMLElement>("[data-cr]").forEach((el) => {
        const [from, to] = CLIPS[el.dataset.cr || "up"] || CLIPS.up;
        const isText = el.dataset.cr === "text";
        gsap.fromTo(
          el,
          { clipPath: from, y: isText ? 30 : 0 },
          {
            clipPath: to,
            y: 0,
            duration: isText ? 1.1 : 1.4,
            ease: isText ? "power4.out" : "expo.inOut",
            delay: Number(el.dataset.delay || 0),
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          }
        );
      });

      // Groups: children reveal one after another (data-cr-group="up|left|alt|circle")
      gsap.utils.toArray<HTMLElement>("[data-cr-group]").forEach((group) => {
        const kind = group.dataset.crGroup || "up";
        Array.from(group.children).forEach((child, i) => {
          const k = kind === "alt" ? (i % 2 ? "down" : "up") : kind;
          gsap.fromTo(
            child,
            { clipPath: CLIPS[k][0] },
            {
              clipPath: CLIPS[k][1],
              duration: 1.3,
              ease: "expo.inOut",
              delay: i * 0.12,
              clearProps: "clipPath",
              scrollTrigger: { trigger: group, start: "top 98%", once: true },
            }
          );
        });
      });

      // Plain fade-up
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      });

      // Section backgrounds: scroll-linked circle reveal, finished by the time the section reaches the header
      gsap.utils.toArray<HTMLElement>("[data-bg-reveal]").forEach((el) => {
        const sec = el.closest("section") || el;
        gsap.fromTo(
          el,
          { clipPath: "circle(18% at 50% 60%)" },
          { clipPath: "circle(110% at 50% 50%)", ease: "none", scrollTrigger: { trigger: sec, start: "top 95%", end: "top 15%", scrub: 0.6 } }
        );
      });

      // 3D tilt-in, scroll-linked to its section (complete when the section is landed on)
      gsap.utils.toArray<HTMLElement>("[data-tilt3d]").forEach((el, i) => {
        const sec = el.closest("section") || el;
        gsap.fromTo(
          el,
          { rotateX: 20, rotateY: i % 2 ? -8 : 8, scale: 0.92, transformPerspective: 1200, transformOrigin: "50% 100%" },
          { rotateX: 0, rotateY: 0, scale: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top 95%", end: "top 15%", scrub: 0.8 } }
        );
      });

      // In-frame parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const media = el.querySelector("img, video");
        if (!media) return;
        gsap.fromTo(media, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Sun emblem spin
      gsap.utils.toArray<HTMLElement>("[data-spin]").forEach((el) => {
        gsap.to(el, { rotate: 240, ease: "none", scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 1 } });
      });

      // Count-up
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const o = { v: 0 };
        const dec = Number(el.dataset.dec || 0);
        gsap.to(o, { v: Number(el.dataset.count), duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", once: true }, onUpdate: () => (el.textContent = o.v.toFixed(dec)) });
      });
    });

    // Pointer 3D tilt
    const offs = Array.from(document.querySelectorAll<HTMLElement>("[data-hover-tilt]")).map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      };
      const leave = () => (el.style.transform = "");
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = setTimeout(refresh, 700);

    return () => {
      ctx.revert();
      offs.forEach((f) => f());
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      clearTimeout(t);
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
