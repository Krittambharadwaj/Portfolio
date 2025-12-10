"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
import profileData from "../../data/profile.json";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Languages",
    skills: profileData.skills.languages,
    color: "neon-cyan",
    icon: "💻"
  },
  {
    title: "Web",
    skills: [...profileData.skills.web, "JS/TS (used in this portfolio)"],
    color: "neon-blue",
    icon: "🌐"
  },
  {
    title: "Database",
    skills: profileData.skills.database,
    color: "neon-purple",
    icon: "🗄️"
  },
  {
    title: "Soft Skills",
    skills: profileData.skills.softSkills,
    color: "neon-cyan",
    icon: "🤝"
  }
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
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              ref={(el) => setRef(el, idx)}
              className="glass neon-border group relative overflow-hidden rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1 hover:shadow-neon"
            >
              <div className="card-veil" />
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{category.icon}</span>
                  <span className="text-lg font-semibold text-white">{category.title}</span>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-neon transition-transform duration-500 group-hover:scale-125" />
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="tag text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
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


