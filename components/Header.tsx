"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export const NAV = [
  { id: "trainings", label: "Trainings" },
  { id: "dates", label: "Dates" },
  { id: "story", label: "Our Story" },
  { id: "retreat", label: "Retreat Centre" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });

    // Highlight the section in view (any section maps to the nearest nav item before it)
    const ids = NAV.map((n) => n.id);
    const secs = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let current = "home";
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const idx = secs.indexOf(e.target as HTMLElement);
          let id = "home";
          for (let i = idx; i >= 0; i--) {
            if (ids.includes(secs[i].id)) {
              id = secs[i].id;
              break;
            }
          }
          if (id !== current) {
            current = id;
            setActive(id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secs.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", on);
      io.disconnect();
    };
  }, []);

  const light = !solid && !open;

  return (
    <header className={`site-header ${light ? "" : "is-solid"}`} style={{ color: light ? "var(--white)" : "var(--brown-deep)" }}>
      <div className="wrap h-full flex items-center justify-between gap-6">
        <a href="#home" aria-label="Salty Prana home" className="flex items-center gap-3 shrink-0">
          <Image src={light ? "/img/logo-white.png" : "/img/logo-brown.png"} alt="Salty Prana" width={500} height={500} priority className="h-[60px] w-[60px] object-contain" />
          <span className="text-[24px] leading-none tracking-[0.04em] hidden sm:block">SALTY PRANA</span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="nav-link" aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-solid !py-[11px] !px-5 !text-[15px]">
            Book a call
          </a>
        </nav>

        <button
          className="lg:hidden w-11 h-11 grid place-items-center rounded-full border border-current/40"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block w-5 h-3">
            <span className={`absolute left-0 right-0 h-px bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 right-0 h-px bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden absolute top-full inset-x-0 glass-cream !rounded-none !rounded-b-[22px] px-[var(--gutter)] py-5 flex flex-col gap-3" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="text-[22px] py-1 text-[var(--brown-deep)]">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
