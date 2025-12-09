"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { label: "C / C++ / Python", vibe: "Logic + Performance" },
  { label: "SQL", vibe: "Data Fluency" },
  { label: "HTML / CSS", vibe: "UI Craft" },
  { label: "Communication & Teamwork", vibe: "Collab Energy" }
];

const Skills = () => {
  const skillRefs = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    skillRefs.current.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 85%" },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out"
      });
    });
  }, []);

  const setRef = (el: HTMLDivElement | null, idx: number) => {
    if (el) skillRefs.current[idx] = el;
  };

  return (
    <section id="skills" className="relative px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-neon-purple">
            ⚙️
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Skills</p>
            <h2 className="text-2xl font-display font-semibold text-white">Toolbelt</h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {skills.map((skill, idx) => (
            <div
              key={skill.label}
              ref={(el) => setRef(el, idx)}
              className="glass neon-border group relative overflow-hidden rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1 hover:shadow-neon"
            >
              <div className="card-veil" />
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-white">{skill.label}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-neon transition-transform duration-500 group-hover:scale-125" />
              </div>
              <p className="mt-2 text-sm text-white/60">{skill.vibe}</p>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple transition-transform duration-700 group-hover:scale-x-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;


