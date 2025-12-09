"use client";

import dynamic from "next/dynamic";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Education from "../components/sections/Education";
import Contact from "../components/sections/Contact";

const Scene = dynamic(() => import("../components/ThreeScene"), { ssr: false });

export default function HomePage() {
  return (
    <div data-barba="wrapper" className="relative overflow-hidden">
      <Scene />
      <section className="relative z-10">
        <Hero />
        <div className="fade-divider my-14" />
        <About />
        <div className="fade-divider my-14" />
        <Skills />
        <div className="fade-divider my-14" />
        <Education />
        <div className="fade-divider my-14" />
        <Contact />
      </section>
    </div>
  );
}


