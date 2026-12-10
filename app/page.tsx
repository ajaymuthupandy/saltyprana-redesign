import Image from "next/image";
import FlipCard from "@/components/FlipCard";
import ContactForm from "@/components/ContactForm";
import HeroTitle from "@/components/HeroTitle";
import { TRAININGS, REVIEWS, img } from "@/lib/data";

const sunWhite = "[filter:brightness(0)_invert(1)]";

export default function Home() {
  return (
    <>
      {/* HOME — CSS-only intro so it plays on first paint */}
      <section id="home" className="h-[100svh] min-h-[600px] flex items-end text-[var(--white)] bg-[var(--brown-deep)]">
        <div className="absolute inset-0">
          <video className="w-full h-full object-cover" src="/video/hero.mp4" poster={img(1)} autoPlay muted loop playsInline preload="auto" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(36,26,16,0.78)] via-[rgba(36,26,16,0.12)] to-[rgba(36,26,16,0.4)]" />
        </div>
        <div className="wrap relative pb-[var(--section-y)] grid gap-6 lg:grid-cols-[1.5fr_1fr] items-end">
          <div>
            <HeroTitle text="Salty Prana" className="h-display pb-[0.2em] -ml-[0.045em] hero-in" style={{ animationDelay: "0.05s" }} />
            <p className="lead mt-1 max-w-[720px] [text-wrap:pretty] hero-in" style={{ animationDelay: "0.2s" }}>
              Home to your next retreat or your world&#8209;class yoga teacher training in Bali.
            </p>
            <div className="flex flex-wrap gap-3 mt-6 hero-in" style={{ animationDelay: "0.32s" }}>
              <a href="#trainings" className="btn btn-cream">
                Choose your training <span className="arr">→</span>
              </a>
              <a href="#retreat" className="btn btn-glass">
                Retreat centre
              </a>
            </div>
          </div>
          <div className="glass p-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 items-center hero-in" style={{ animationDelay: "0.42s" }} data-hover-tilt>
            <Image src="/img/sun.png" alt="" width={722} height={739} className={`w-[64px] h-auto row-span-2 ${sunWhite}`} aria-hidden />
            <p className="m-0 text-[22px] leading-tight">Next 200HR Vinyasa</p>
            <p className="m-0 opacity-90">5 – 25 October 2026</p>
            <div className="col-span-2 flex items-center justify-between border-t border-white/30 pt-3 text-[15px] gap-3">
              <span>€500 deposit secures your spot</span>
              <span>★ 4.9 from 410 reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRAININGS — flip cards, alternating wipe */}
      <section id="trainings" className="frame bg-[var(--cream)]">
        <div className="wrap fill">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <h2 className="h1 text-[var(--brown-deep)]" data-cr="text">
              Choose your training
            </h2>
            <p className="lead max-w-[440px] text-[var(--brown)]" data-cr="text" data-delay="0.15">
              Hover or tap a card to flip it. Yoga Alliance certified, taught by Celine & Ben.
            </p>
          </div>
          <div className="fill-grow grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4" data-cr-group="alt">
            {TRAININGS.map((t) => (
              <FlipCard key={t.slug} img={t.img} title={t.name} sub={t.tag} lines={t.dates} points={t.points} cta={{ href: "#contact", label: "Enquire" }} className="h-[440px] lg:h-full" />
            ))}
          </div>
        </div>
      </section>

      {/* DATES — circle background reveal + glass columns */}
      <section id="dates" className="frame text-[var(--white)]">
        <div className="absolute inset-0 bg-[var(--brown-deep)]" />
        <div className="absolute inset-0" data-bg-reveal data-parallax>
          <Image src={img(37)} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
          <div className="absolute inset-0 bg-[rgba(36,26,16,0.5)]" />
        </div>
        <div className="wrap fill relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <h2 className="h1" data-cr="text">
              Future dates 2026 / 2027
            </h2>
            <p className="lead opacity-90" data-cr="text" data-delay="0.15">
              Book your spot with a €500 deposit.
            </p>
          </div>
          <div className="fill-grow grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4" data-cr-group="up">
            {TRAININGS.map((t) => (
              <div key={t.slug} className="glass p-6 flex flex-col gap-4" data-hover-tilt>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h3">{t.name}</h3>
                  <Image src="/img/sun.png" alt="" width={722} height={739} className={`w-9 h-auto opacity-80 ${sunWhite}`} aria-hidden />
                </div>
                <ul className="list-none p-0 m-0 flex flex-col gap-2">
                  {t.dates.map((d) => (
                    <li key={d} className="text-[19px] leading-tight border-b border-white/25 pb-2">
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="relative flex-1 min-h-[140px] rounded-[14px] overflow-hidden zoom">
                  <Image src={t.img} alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" aria-hidden />
                </div>
                <a href="#contact" className="btn btn-cream self-start !py-3 !px-5 !text-[14px]">
                  Secure your spot <span className="arr">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY — curtain + side wipes */}
      <section id="story" className="frame bg-[var(--brown-deep)] text-[var(--cream)]">
        <div className="wrap fill">
          <div className="fill-grow grid gap-[var(--gap)] lg:grid-cols-[1.05fr_1fr]">
            <div className="grid grid-cols-[1.3fr_1fr] grid-rows-2 gap-[var(--gap)] h-[520px] lg:h-full">
              <div className="row-span-2 relative rounded-[22px] overflow-hidden" data-cr="curtain" data-parallax>
                <Image src={img(30)} alt="Celine and Ben meditating by the ocean cliffs" fill sizes="(max-width: 1024px) 60vw, 32vw" className="object-cover" />
              </div>
              <div className="relative rounded-[22px] overflow-hidden zoom" data-cr="left" data-delay="0.2">
                <Image src={img(11)} alt="Celine and Ben with surfboards" fill sizes="(max-width: 1024px) 40vw, 22vw" className="object-cover" />
              </div>
              <div className="relative rounded-[22px] overflow-hidden zoom" data-cr="right" data-delay="0.35">
                <Image src={img(23)} alt="Celine and Ben teaching" fill sizes="(max-width: 1024px) 40vw, 22vw" className="object-cover" />
              </div>
            </div>
            <div className="relative rounded-[22px] overflow-hidden flex" data-cr="down">
              <Image src={img(4)} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" aria-hidden />
              <div className="absolute inset-0 bg-[rgba(36,26,16,0.35)]" />
              <div className="relative glass m-3 md:m-4 p-6 md:p-8 flex flex-col justify-center gap-4 text-[var(--white)] w-full">
                <h2 className="h2" data-cr="text" data-delay="0.3">
                  Hi, we are Celine & Ben
                </h2>
                <p className="lead">
                  An Australian-Swiss couple who met on a teacher training in India. Through Shaivism Tantra meditation, philosophy and pranayama, we help you go
                  within, on and off the mat.
                </p>
                <blockquote className="m-0 border-l-2 border-[var(--cream)] pl-5 text-[clamp(20px,1.8vw,27px)] leading-tight">
                  “When you know you are the ocean, you are not afraid of the waves.”
                </blockquote>
                <div className="flex flex-wrap gap-2">
                  {["Vinyasa", "Yin", "Shaivism Tantra", "Pranayama", "Ocean & surf"].map((c) => (
                    <span key={c} className="px-4 py-1.5 rounded-full border border-white/40 bg-white/10 text-[15px]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION — circle bg reveal, glass cards alt wipe */}
      <section id="vision" className="frame text-[var(--white)]">
        <div className="absolute inset-0 bg-[var(--brown)]" />
        <div className="absolute inset-0" data-bg-reveal data-parallax>
          <Image src={img(16)} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
          <div className="absolute inset-0 bg-[rgba(36,26,16,0.4)]" />
        </div>
        <div className="wrap fill relative">
          <h2 className="h1 mb-6 max-w-[900px]" data-cr="text">
            A grounded yoga kula
          </h2>
          <div className="fill-grow grid gap-[var(--gap)] lg:grid-cols-3" data-cr-group="alt">
            {[
              ["Lifelong learners", "Yoga is a lifelong process of self-discovery. There is always more to learn."],
              ["Humility", "Humility keeps us curious, open and in awe of each day."],
              ["Community", "A caring, heart-centred kula that supports, shares and grows together, long after training."],
            ].map(([t, d]) => (
              <div key={t} className="glass p-7 min-h-[220px] flex flex-col justify-end" data-hover-tilt>
                <Image src="/img/sun.png" alt="" width={722} height={739} className={`w-12 h-auto mb-auto opacity-85 ${sunWhite}`} data-spin aria-hidden />
                <h3 className="h2 mt-6">{t}</h3>
                <p className="lead mt-3 opacity-90">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KULA — stats column + three tall flip cards with graduate quotes */}
      <section id="kula" className="frame bg-[var(--brown)] text-[var(--cream)]">
        <div className="wrap fill">
          <div className="fill-grow grid gap-[clamp(20px,3vw,48px)] lg:grid-cols-[0.95fr_1.35fr]">
            <div className="flex flex-col justify-center gap-5 min-h-0">
              <h2 className="h1 pb-[0.08em]" data-cr="text">
                Hundreds of teachers, one community
              </h2>
              <p className="lead opacity-90 max-w-[520px]" data-cr="text" data-delay="0.1">
                Mentorship and a worldwide kula that stay with you long after your last day of training.
              </p>
              <dl className="m-0 grid grid-cols-3 border-y border-[var(--cream)]/25" data-cr-group="up">
                <div className="py-4 pr-3">
                  <dt className="text-[clamp(34px,3.4vw,52px)] leading-none">
                    <span data-count="4.9" data-dec="1">
                      4.9
                    </span>
                    ★
                  </dt>
                  <dd className="m-0 mt-2 text-[15px] opacity-85">Google rating</dd>
                </div>
                <div className="py-4 px-3 border-l border-[var(--cream)]/25">
                  <dt className="text-[clamp(34px,3.4vw,52px)] leading-none">
                    <span data-count="410">410</span>
                  </dt>
                  <dd className="m-0 mt-2 text-[15px] opacity-85">reviews</dd>
                </div>
                <div className="py-4 pl-3 border-l border-[var(--cream)]/25">
                  <dt className="text-[clamp(34px,3.4vw,52px)] leading-none">100s</dt>
                  <dd className="m-0 mt-2 text-[15px] opacity-85">teachers trained</dd>
                </div>
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-5" data-reveal data-delay="0.2">
                <Image src="/img/badge-200h.png" alt="Yoga Alliance RYS 300, RYS 200 and E-RYT 500" width={800} height={291} className="w-[clamp(180px,16vw,240px)] h-auto" />
                <a href="#contact" className="btn btn-cream">
                  Talk to us <span className="arr">→</span>
                </a>
              </div>
            </div>
            <div className="grid gap-[var(--gap)] sm:grid-cols-3 lg:h-full" data-cr-group="alt">
              <FlipCard
                img={img(7)}
                title="Learn"
                sub="Philosophy, anatomy, teaching"
                quote={{ text: "Ben & Celine are knowledgeable, patient and kind. A place of growth, community and compassion.", name: "Lorela Blakcori" }}
                className="h-[400px] lg:h-full"
              />
              <FlipCard
                img={img(28)}
                title="Practise"
                sub="Daily asana & pranayama"
                quote={{ text: "Second time back at Salty Prana for YTT!! Highly recommend the somatics training.", name: "Lacie Kathleen" }}
                className="h-[400px] lg:h-full"
              />
              <FlipCard
                img={img(36)}
                title="Belong"
                sub="A kula for life"
                quote={{ text: "I truly couldn't have asked for a better experience. Celine and Ben are incredible!", name: "Sarah Stimson" }}
                className="h-[400px] lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* RETREAT — circle bg reveal, glass panel wipe, facility flips */}
      <section id="retreat" className="frame text-[var(--white)]">
        <div className="absolute inset-0 bg-[var(--brown-deep)]" />
        <div className="absolute inset-0" data-bg-reveal data-parallax>
          <Image src={img(18)} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
          <div className="absolute inset-0 bg-[rgba(36,26,16,0.42)]" />
        </div>
        <div className="wrap fill relative">
          <div className="fill-grow grid gap-[var(--gap)] lg:grid-cols-[1fr_1.5fr]">
            <div className="glass p-7 md:p-8 flex flex-col justify-center gap-5" data-cr="left">
              <h2 className="h1">Our retreat centre in Bali</h2>
              <p className="lead">Open-air shalas, pool, sauna, ice bath, nourishing food and calm rooms. Host your own retreat with us.</p>
              <ul className="list-none p-0 m-0 grid grid-cols-2 gap-2 text-[17px]">
                {["Two yoga shalas", "Pool & sauna", "Ice bath", "Fresh local food", "Private & shared rooms", "Ocean nearby"].map((x) => (
                  <li key={x} className="border-b border-white/25 pb-2">
                    ✦ {x}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-cream self-start">
                Plan your retreat <span className="arr">→</span>
              </a>
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-[var(--gap)] h-[640px] lg:h-full" data-cr-group="circle">
              {[
                { i: img(19), t: "Pool", l: ["Swim between classes"] },
                { i: img(20), t: "Sauna & spa", l: ["Heat, rest, recover", "Ice bath"] },
                { i: img(17), t: "Kitchen", l: ["Fresh, nourishing food"] },
                { i: img(16), t: "Rooftop", l: ["Views to the ocean"] },
              ].map((r) => (
                <FlipCard key={r.t} img={r.i} title={r.t} lines={r.l} className="h-full" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROOMS & SHALAS — frame reveal + alt wipes */}
      <section id="rooms" className="frame bg-[var(--cream)]">
        <div className="wrap fill">
          <div className="fill-grow grid gap-[var(--gap)] lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col gap-4 min-h-0">
              <h2 className="h1 text-[var(--brown-deep)]" data-cr="text">
                Shalas & rooms
              </h2>
              <p className="lead text-[var(--brown)]" data-cr="text" data-delay="0.1">
                Practise under Balinese roofs open to the breeze, then rest in calm, natural rooms.
              </p>
              <div className="relative rounded-[22px] overflow-hidden flex-1 min-h-[260px]" data-cr="frame" data-parallax>
                <Image src={img(8)} alt="Group circle in the shala" fill sizes="(max-width: 1024px) 100vw, 38vw" className="object-cover" />
              </div>
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-[var(--gap)] h-[640px] lg:h-full" data-cr-group="alt">
              {[
                { i: img(12), t: "Private Room", l: ["Queen bed", "Garden light"] },
                { i: img(14), t: "Garden Room", l: ["Natural textures", "Calm and cool"] },
                { i: img(13), t: "Shared Loft", l: ["Bunk-style beds", "Share with your group"] },
                { i: img(33), t: "Double Room", l: ["Woven details", "Soft morning light"] },
              ].map((r) => (
                <FlipCard key={r.t} img={r.i} title={r.t} lines={r.l} cta={{ href: "#contact", label: "Enquire" }} className="h-full" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS — curtain band + glass marquee */}
      <section id="reviews" className="frame bg-[var(--brown-deep)] text-[var(--cream)]">
        <div className="wrap flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <h2 className="h1" data-cr="text">
            What our yoga teachers say
          </h2>
          <span className="btn btn-cream pointer-events-none" data-cr="right">
            ★ 4.9 on Google
          </span>
        </div>
        <div className="relative marquee-wrap overflow-hidden fill-grow flex flex-col justify-center" data-cr="curtain">
          <div className="absolute inset-0">
            <Image src={img(38)} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
            <div className="absolute inset-0 bg-[rgba(58,44,30,0.35)]" />
          </div>
          <div className="relative flex flex-col gap-[var(--gap)] py-6">
            {[0, 1].map((row) => (
              <div key={row} className={`marquee ${row ? "rev" : ""}`}>
                {[...REVIEWS, ...REVIEWS].map((r, i) => (
                  <figure key={i} className="glass w-[min(400px,80vw)] p-5 m-0 text-[var(--white)] shrink-0" data-hover-tilt>
                    <p className="m-0 text-[14px] tracking-[0.2em]">★★★★★</p>
                    <blockquote className="m-0 mt-2 text-[18px] leading-snug">“{r.text}”</blockquote>
                    <figcaption className="mt-3 opacity-85">{r.name}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT — last section, fits with the footer */}
      <section id="contact" className="frame fit-last text-[var(--white)]">
        <div className="absolute inset-0 bg-[var(--brown-deep)]" />
        <div className="absolute inset-0" data-bg-reveal data-parallax>
          <Image src={img(1)} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
          <div className="absolute inset-0 bg-[rgba(36,26,16,0.45)]" />
        </div>
        <div className="wrap relative grid gap-[var(--gap)] lg:grid-cols-[1fr_1.1fr] items-center">
          <div className="flex flex-col gap-4">
            <h2 className="h1" data-cr="text">
              Book your spot
            </h2>
            <p className="lead max-w-[520px]" data-cr="text" data-delay="0.1">
              Ask about a training, the retreat centre, or a free 30-minute exploration call.
            </p>
            <div className="flex flex-wrap gap-3" data-reveal data-delay="0.2">
              <a href="https://www.instagram.com/saltyprana" target="_blank" rel="noreferrer" className="btn btn-glass">
                Instagram
              </a>
              <a href="https://open.spotify.com/show/36NnDw5cOEC8aWXFCbzOjH" target="_blank" rel="noreferrer" className="btn btn-glass">
                Podcast
              </a>
            </div>
          </div>
          <div data-cr="up" data-delay="0.15">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
