"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
import profileData from "../../data/profile.json";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (!timelineRef.current) return;
    gsap.from(timelineRef.current.querySelectorAll(".edu-node"), {
      scrollTrigger: { trigger: timelineRef.current, start: "top 80%" },
      x: -40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out"
    });
  }, []);

  return (
    <section id="education" className="relative px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-neon-blue">
            🎓
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Education</p>
            <h2 className="text-2xl font-display font-semibold text-white">Timeline</h2>
          </div>
        </div>
        <div ref={timelineRef} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur glass neon-border">
          <div className="card-veil" />
          <div className="absolute left-4 top-6 bottom-6 w-px bg-gradient-to-b from-neon-cyan/60 via-white/30 to-neon-purple/60" />
          <div className="edu-node relative pl-10">
            <div className="absolute left-2 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-neon-cyan shadow-neon" />
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Expected Graduation: {profileData.education.expectedGraduation}</p>
            <h3 className="mt-1 text-xl font-semibold text-white">{profileData.education.college}</h3>
            <p className="text-white/70">{profileData.education.degree}</p>
            <div className="mt-4">
              <p className="text-sm font-medium text-white/80 mb-2">Key Coursework:</p>
              <div className="flex flex-wrap gap-2">
                {profileData.education.coursework.map((course, idx) => (
                  <span key={idx} className="tag text-xs">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;


