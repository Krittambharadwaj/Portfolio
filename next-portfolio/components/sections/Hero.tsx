"use client";

import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const titles = ["BCA Graduate", "Creative Developer", "Problem Solver"];

const Hero = () => {
  const [activeTitle, setActiveTitle] = useState(titles[0]);
  const [displayed, setDisplayed] = useState("");

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".hero-badge", { opacity: 0, y: -20, duration: 0.4 })
      .from(".hero-title", { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" }, "-=0.1")
      .from(".hero-copy", { opacity: 0, y: 10, duration: 0.5 }, "-=0.2")
      .from(".hero-cta", { opacity: 0, scale: 0.9, duration: 0.4 }, "-=0.1");
  }, []);

  useEffect(() => {
    let index = 0;
    let charIndex = 0;
    let deleting = false;
    let frame: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = titles[index];
      if (!deleting) {
        setDisplayed(current.slice(0, charIndex + 1));
        charIndex += 1;
        if (charIndex === current.length) {
          deleting = true;
          frame = setTimeout(tick, 1400);
          return;
        }
      } else {
        setDisplayed(current.slice(0, charIndex - 1));
        charIndex -= 1;
        if (charIndex === 0) {
          deleting = false;
          index = (index + 1) % titles.length;
        }
      }
      frame = setTimeout(tick, deleting ? 40 : 90);
    };

    frame = setTimeout(tick, 400);
    return () => clearTimeout(frame);
  }, []);

  useEffect(() => {
    setActiveTitle(displayed);
  }, [displayed]);

  return (
    <div className="relative px-6 pb-10 pt-24 sm:pt-28 md:pt-32">
      <div className="blur-spot -left-16 top-12" />
      <div className="blur-spot right-0 top-32" />
      <div className="mx-auto max-w-5xl">
        <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70 backdrop-blur">
          Neon Rave Portfolio
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-cyan shadow-neon" />
        </div>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="hero-title space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Kritam Kumari</p>
            <h1 className="text-4xl font-display font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              Building{" "}
              <span className="glow-text">animated experiences</span> that feel alive in the browser.
            </h1>
            <p className="hero-copy max-w-xl text-lg text-white/70">
              I fuse code, motion, and story to craft immersive digital moments. Let&apos;s vibe with
              neon light, 3D depth, and buttery smooth transitions.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="hero-cta button-neon text-sm">
                <span>View My Work</span>
              </button>
              <div className="flex items-center gap-3 text-white/60">
                <div className="h-10 w-10 rounded-full bg-white/5 ring-1 ring-white/10 backdrop-blur flex items-center justify-center">
                  <span className="text-lg">⚡</span>
                </div>
                <div className="text-xs uppercase tracking-[0.2em]">
                  <div>Next.js</div>
                  <div className="text-white/50">GSAP + Three.js</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="glass neon-border relative overflow-hidden rounded-3xl p-8 shadow-neon">
              <div className="card-veil" />
              <div className="text-sm uppercase tracking-[0.24em] text-white/60">Live Titles</div>
              <div className="mt-4 text-3xl font-display font-semibold text-white glow-text">
                {activeTitle || "Creative Developer"}
                <span className="ml-1 text-neon-cyan">|</span>
              </div>
              <div className="mt-6 space-y-4 text-sm text-white/65">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Focus</span>
                  <span className="tag">Immersive UI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Mood</span>
                  <span className="tag">Neon Rave</span>
                </div>
                <div className="fade-divider" />
                <p className="text-white/60">
                  Expect kinetic typography, glitch accents, and a custom neon cursor guiding the flow.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60">
                <span className="h-2 w-2 rounded-full bg-neon-purple shadow-neon" />
                Smooth Scroll
                <span className="h-2 w-2 rounded-full bg-neon-blue shadow-neon" />
                Barba.js Transitions
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;


