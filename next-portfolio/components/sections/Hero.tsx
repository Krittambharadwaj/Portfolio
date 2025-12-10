"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { motion } from "framer-motion";
import profileData from "../../data/profile.json";
import Link from "next/link";

const Hero = () => {
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".hero-badge", { opacity: 0, y: -20, duration: 0.4 })
      .from(".hero-title", { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" }, "-=0.1")
      .from(".hero-copy", { opacity: 0, y: 10, duration: 0.5 }, "-=0.2")
      .from(".hero-cta", { opacity: 0, scale: 0.9, duration: 0.4 }, "-=0.1");
  }, []);

  return (
    <div className="relative px-6 pb-10 pt-24 sm:pt-28 md:pt-32">
      <div className="blur-spot -left-16 top-12" />
      <div className="blur-spot right-0 top-32" />
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="hero-badge inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Portfolio
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-cyan shadow-neon" />
        </motion.div>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="hero-title space-y-6">
            <motion.p
              className="text-sm uppercase tracking-[0.3em] text-white/60"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {profileData.name}
            </motion.p>
            <motion.h1
              className="text-4xl font-display font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="glow-text">{profileData.name}</span>
            </motion.h1>
            <motion.p
              className="hero-copy max-w-xl text-lg text-white/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Aspiring BCA Graduate • Entry-Level Software Engineer
            </motion.p>
            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link href="/projects" className="hero-cta button-neon text-sm">
                <span>View Projects</span>
              </Link>
              <Link href="/resume" className="hero-cta button-neon text-sm bg-white/5 border-white/20">
                <span>Download Resume</span>
              </Link>
            </motion.div>
            <motion.div
              className="flex items-center gap-3 text-sm text-white/60 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <span>{profileData.phone}</span>
              <span className="text-white/30">•</span>
              <span>{profileData.email}</span>
            </motion.div>
          </div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass neon-border relative overflow-hidden rounded-3xl p-8 shadow-neon">
              <div className="card-veil" />
              <div className="text-sm uppercase tracking-[0.24em] text-white/60">Status</div>
              <div className="mt-4 text-2xl font-display font-semibold text-white glow-text">
                Available for Opportunities
                <span className="ml-1 text-neon-cyan">|</span>
              </div>
              <div className="mt-6 space-y-4 text-sm text-white/65">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Location</span>
                  <span className="tag">{profileData.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Education</span>
                  <span className="tag">BCA Student</span>
                </div>
                <div className="fade-divider" />
                <p className="text-white/60">
                  Ready to contribute my skills and knowledge to help organizations grow and innovate.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;


