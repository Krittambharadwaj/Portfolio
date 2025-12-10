"use client";

import dynamic from "next/dynamic";
import ProjectCard from "../../components/ProjectCard";
import profileData from "../../data/profile.json";

const Scene = dynamic(() => import("../../components/ThreeScene"), { ssr: false });

export default function ProjectsPage() {
  return (
    <div data-barba="wrapper" className="relative overflow-hidden min-h-screen">
      <Scene />
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-neon-purple">
                🚀
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/50">Projects</p>
                <h1 className="text-3xl md:text-4xl font-display font-semibold text-white">My Work</h1>
              </div>
            </div>
            <p className="max-w-2xl text-lg text-white/70 mt-4">
              A collection of projects showcasing my skills in web development, programming, and creative problem-solving.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {profileData.projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                tech={project.tech}
                isReal={project.isReal}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

