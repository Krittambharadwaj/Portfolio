"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    cardsRef.current.forEach((card, idx) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%"
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        delay: idx * 0.06,
        ease: "power3.out"
      });
    });
  }, []);

  const setRef = (el: HTMLDivElement | null, idx: number) => {
    if (el) cardsRef.current[idx] = el;
  };

  return (
    <section id="about" className="relative px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-neon-cyan">
            ✦
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">About</p>
            <h2 className="text-2xl font-display font-semibold text-white">Who I Am</h2>
          </div>
        </div>
        <p className="max-w-3xl text-lg text-white/70">
          I am a BCA student with strong skills in C, Python, SQL and front-end development. I love
          building creative, animated and interactive web experiences.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Creative Engineering", copy: "UI that pulses with neon, motion, and story." },
            { title: "Full Stack Logic", copy: "C, Python, SQL fundamentals to ground the visuals." },
            { title: "Collaboration", copy: "Clear communication and teamwork to ship fast." }
          ].map((item, idx) => (
            <div
              key={item.title}
              ref={(el) => setRef(el, idx)}
              className="glass neon-border relative overflow-hidden rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="card-veil" />
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <span className="h-2 w-2 rounded-full bg-neon-blue shadow-neon" />
              </div>
              <p className="mt-3 text-sm text-white/65">{item.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;


