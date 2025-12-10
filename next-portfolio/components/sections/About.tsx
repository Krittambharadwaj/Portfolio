"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import profileData from "../../data/profile.json";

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

  // Rewrite objective into friendly 2-3 line summary
  const aboutSummary = `I'm an aspiring BCA graduate passionate about software development and problem-solving. I'm seeking an entry-level position where I can apply my knowledge in programming languages, web technologies, and database management to contribute meaningfully to an organization's growth. With strong communication skills and a fresh perspective, I'm ready to bring energy and dedication to every project.`;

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
        <p className="max-w-3xl text-lg text-white/70 leading-relaxed">
          {aboutSummary}
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div
            ref={(el) => setRef(el, 0)}
            className="glass neon-border relative overflow-hidden rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="card-veil" />
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Location</h3>
              <span className="h-2 w-2 rounded-full bg-neon-blue shadow-neon" />
            </div>
            <p className="mt-3 text-sm text-white/65">{profileData.location}</p>
          </div>
          <div
            ref={(el) => setRef(el, 1)}
            className="glass neon-border relative overflow-hidden rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="card-veil" />
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Education</h3>
              <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-neon" />
            </div>
            <p className="mt-3 text-sm text-white/65">
              {profileData.education.degree}
              <br />
              <span className="text-white/50">{profileData.education.college}</span>
              <br />
              <span className="text-xs text-white/40">Expected: {profileData.education.expectedGraduation}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


