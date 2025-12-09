"use client";

import { FormEvent, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);

  useGSAP(() => {
    if (!formRef.current) return;
    gsap.from(formRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 85%"
      }
    });
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    gsap.fromTo(
      ".contact-button",
      { scale: 1 },
      { scale: 1.06, yoyo: true, repeat: 1, duration: 0.15, ease: "power1.inOut" }
    );
  };

  return (
    <section id="contact" className="relative px-6 pb-20">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-neon-cyan">
            ☎️
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Contact</p>
            <h2 className="text-2xl font-display font-semibold text-white">Let&apos;s Build</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="glass neon-border rounded-2xl p-6">
            <div className="card-veil" />
            <div className="space-y-3 text-white/70">
              <div className="flex items-center gap-3">
                <span className="tag">Phone</span>
                <span className="text-white/80">+91 8317732871</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="tag">Email</span>
                <span className="text-white/80">kritam730@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="tag">Location</span>
                <span className="text-white/80">Patna, India</span>
              </div>
              <p className="pt-2 text-sm text-white/60">
                Reach out for collabs, freelance gigs, or just to chat about motion design and neon UI.
              </p>
            </div>
          </div>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass neon-border relative overflow-hidden rounded-2xl p-6"
          >
            <div className="card-veil" />
            <div className="grid gap-4">
              <input className="neon-input" placeholder="Your name" required />
              <input className="neon-input" type="email" placeholder="Email" required />
              <textarea className="neon-input min-h-[120px]" placeholder="Project vibes" required />
              <button
                type="submit"
                className="contact-button button-neon w-fit px-6 py-3 text-sm uppercase tracking-[0.2em]"
              >
                <span>Send Pulse</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


