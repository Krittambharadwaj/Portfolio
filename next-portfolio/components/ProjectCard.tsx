"use client";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  isReal: boolean;
  index: number;
}

const ProjectCard = ({ title, description, tech, isReal, index }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (cardRef.current) {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%"
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: "power3.out"
      });
    }
  }, [index]);

  return (
    <motion.div
      ref={cardRef}
      className="glass neon-border group relative overflow-hidden rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-2 hover:shadow-neon"
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 40 }}
    >
      <div className="card-veil" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-display font-semibold text-white">{title}</h3>
          {isReal ? (
            <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-neon animate-pulse" />
          ) : (
            <span className="text-xs uppercase tracking-[0.2em] text-white/40">Coming Soon</span>
          )}
        </div>
        <p className="text-white/70 mb-4 leading-relaxed">{description}</p>
        {tech.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tech.map((t, idx) => (
              <span key={idx} className="tag text-xs">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;

