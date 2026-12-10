"use client";
import { useState } from "react";

const field = "w-full rounded-[14px] bg-white/12 border border-white/40 px-4 py-2.5 text-[17px] text-white placeholder:text-white/70 outline-none focus:border-white focus:bg-white/20 transition-colors font-[inherit]";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="glass p-5 md:p-6 grid gap-2.5 sm:grid-cols-2"
      data-tilt3d
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <div className="sm:col-span-2 py-10 text-center">
          <p className="h2 m-0">Thank you</p>
          <p className="lead mt-3">We&apos;ll be in touch soon.</p>
        </div>
      ) : (
        <>
          <input className={field} name="name" placeholder="Your name" required aria-label="Your name" />
          <input className={field} name="email" type="email" placeholder="Email" required aria-label="Email" />
          <select className={`${field} sm:col-span-2 [&>option]:text-black`} name="topic" aria-label="I'm interested in" defaultValue="">
            <option value="" disabled>
              I&apos;m interested in…
            </option>
            <option>200HR Vinyasa</option>
            <option>300HR Vinyasa</option>
            <option>50HR Yin</option>
            <option>100HR Modules</option>
            <option>Booking the retreat centre</option>
            <option>Free 30-minute call</option>
          </select>
          <textarea className={`${field} sm:col-span-2 h-[clamp(70px,12vh,130px)] resize-none`} name="message" placeholder="Your message" aria-label="Message" />
          <button type="submit" className="btn btn-cream sm:col-span-2 justify-center">
            Send <span className="arr">→</span>
          </button>
        </>
      )}
    </form>
  );
}
