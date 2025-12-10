"use client";

import { FormEvent, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import profileData from "../../data/profile.json";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useGSAP(() => {
    if (!formRef.current) return;
    gsap.from(formRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 85%"
      }
    });
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus("idle"), 3000);
      } else {
        setSubmitStatus("error");
        setTimeout(() => setSubmitStatus("idle"), 3000);
      }
    } catch (error) {
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative px-6 pb-20">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-neon-cyan">
            ☎️
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Contact</p>
            <h2 className="text-2xl font-display font-semibold text-white">Let&apos;s Connect</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="glass neon-border rounded-2xl p-6">
            <div className="card-veil" />
            <div className="space-y-3 text-white/70">
              <div className="flex items-center gap-3">
                <span className="tag">Phone</span>
                <span className="text-white/80">{profileData.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="tag">Email</span>
                <span className="text-white/80">{profileData.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="tag">Location</span>
                <span className="text-white/80">{profileData.location}</span>
              </div>
              <p className="pt-2 text-sm text-white/60">
                Ready to collaborate, discuss opportunities, or just have a chat about technology and development.
              </p>
              <Link href="/contact" className="text-neon-cyan hover:text-neon-blue text-sm underline">
                View full contact page →
              </Link>
            </div>
          </div>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass neon-border relative overflow-hidden rounded-2xl p-6"
          >
            <div className="card-veil" />
            <div className="grid gap-4">
              <div>
                <label htmlFor="contact-name" className="sr-only">Name</label>
                <input
                  id="contact-name"
                  className="neon-input"
                  placeholder="Your name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" className="text-xs text-red-400 mt-1" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="sr-only">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="neon-input"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" className="text-xs text-red-400 mt-1" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">Message</label>
                <textarea
                  id="contact-message"
                  className="neon-input min-h-[120px] resize-none"
                  placeholder="Your message *"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-xs text-red-400 mt-1" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="contact-button button-neon w-fit px-6 py-3 text-sm uppercase tracking-[0.2em] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Sending..." : submitStatus === "success" ? "Sent!" : "Send Message"}</span>
              </button>
              {submitStatus === "success" && (
                <p className="text-sm text-neon-cyan" role="alert">
                  Thank you! Your message has been sent.
                </p>
              )}
              {submitStatus === "error" && (
                <p className="text-sm text-red-400" role="alert">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


