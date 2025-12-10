"use client";

import dynamic from "next/dynamic";
import profileData from "../../data/profile.json";
import Script from "next/script";

const Scene = dynamic(() => import("../../components/ThreeScene"), { ssr: false });

export default function ResumePage() {
  const handleDownload = () => {
    // In a real implementation, this would download a PDF
    // For now, we'll create a printable version
    window.print();
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    email: profileData.email,
    telephone: profileData.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: profileData.location
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: profileData.education.college
    },
    knowsAbout: [
      ...profileData.skills.languages,
      ...profileData.skills.web,
      ...profileData.skills.database,
      ...profileData.skills.softSkills
    ]
  };

  return (
    <>
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div data-barba="wrapper" className="relative overflow-hidden min-h-screen">
        <Scene />
        <section className="relative z-10 px-6 py-24 print:py-8">
          <div className="mx-auto max-w-4xl">
            {/* Print-only header */}
            <div className="hidden print:block mb-8">
              <h1 className="text-3xl font-display font-bold text-white">{profileData.name}</h1>
              <p className="text-white/70 mt-2">{profileData.phone} • {profileData.email}</p>
              <p className="text-white/60">{profileData.location}</p>
            </div>

            {/* Screen header */}
            <div className="mb-8 print:hidden">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-display font-semibold text-white mb-2">
                    {profileData.name}
                  </h1>
                  <p className="text-white/70">{profileData.phone} • {profileData.email}</p>
                  <p className="text-white/60">{profileData.location}</p>
                </div>
                <button
                  onClick={handleDownload}
                  className="button-neon px-6 py-3 text-sm uppercase tracking-[0.2em]"
                >
                  <span>Download Resume (PDF)</span>
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="glass neon-border rounded-2xl p-8 print:p-0 print:bg-transparent print:border-0 print:shadow-none">
              <div className="card-veil print:hidden" />

              {/* Objective */}
              <section className="mb-8">
                <h2 className="text-xl font-display font-semibold text-white mb-3 border-b border-white/10 pb-2">
                  Objective
                </h2>
                <p className="text-white/80 leading-relaxed">{profileData.objective}</p>
              </section>

              {/* Education */}
              <section className="mb-8">
                <h2 className="text-xl font-display font-semibold text-white mb-3 border-b border-white/10 pb-2">
                  Education
                </h2>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {profileData.education.degree}
                  </h3>
                  <p className="text-white/70">{profileData.education.college}</p>
                  <p className="text-white/60 text-sm mt-1">
                    Expected Graduation: {profileData.education.expectedGraduation}
                  </p>
                  <div className="mt-3">
                    <p className="text-sm font-medium text-white/80 mb-2">Key Coursework:</p>
                    <ul className="list-disc list-inside text-white/70 text-sm space-y-1">
                      {profileData.education.coursework.map((course, idx) => (
                        <li key={idx}>{course}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Skills */}
              <section className="mb-8">
                <h2 className="text-xl font-display font-semibold text-white mb-3 border-b border-white/10 pb-2">
                  Skills
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-base font-semibold text-white/90 mb-2">Languages</h3>
                    <p className="text-white/70 text-sm">{profileData.skills.languages.join(", ")}</p>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white/90 mb-2">Web Technologies</h3>
                    <p className="text-white/70 text-sm">{profileData.skills.web.join(", ")}</p>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white/90 mb-2">Database</h3>
                    <p className="text-white/70 text-sm">{profileData.skills.database.join(", ")}</p>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white/90 mb-2">Soft Skills</h3>
                    <p className="text-white/70 text-sm">{profileData.skills.softSkills.join(", ")}</p>
                  </div>
                </div>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-xl font-display font-semibold text-white mb-3 border-b border-white/10 pb-2">
                  Contact
                </h2>
                <div className="space-y-2 text-white/70">
                  <p><strong className="text-white">Phone:</strong> {profileData.phone}</p>
                  <p><strong className="text-white">Email:</strong> {profileData.email}</p>
                  <p><strong className="text-white">Location:</strong> {profileData.location}</p>
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

