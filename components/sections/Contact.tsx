"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Send,
  Mail,
  Github,
  Linkedin,
  MapPin,
  CheckCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/* -------------------- TYPES -------------------- */

type FormState = {
  name: string;
  email: string;
  message: string;
};

/* -------------------- COMPONENT -------------------- */

export default function Contact() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  /* -------------------- HANDLERS -------------------- */

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Fake submit delay (replace with real API later)
    await new Promise((res) => setTimeout(res, 1500));

    setIsLoading(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  /* -------------------- SOCIAL LINKS -------------------- */

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/meet-bodhanwala-607724230",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:meetbodhanwala@gmail.com",
      label: "Email",
    },
  ];

  /* -------------------- RENDER -------------------- */

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-950 to-black" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-violet-400 text-sm font-semibold uppercase">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Let’s Work Together
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* -------------------- INFO -------------------- */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-violet-400" />
              <a
                href="mailto:meetbodhanwala@gmail.com"
                className="text-white hover:text-violet-400 transition-colors"
              >
                meetbodhanwala@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-violet-400" />
              <span className="text-white">Remote / India</span>
            </div>

            <div className="flex gap-4 mt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="p-3 rounded-lg bg-white/5 border border-white/10
                             hover:border-violet-500/40 hover:bg-violet-500/10
                             transition-all"
                >
                  <link.icon className="text-violet-400" />
                </a>
              ))}
            </div>
          </div>

          {/* -------------------- FORM -------------------- */}
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-4" />
                <p className="text-white">
                  Message sent successfully!
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  placeholder="Your name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  required
                />

                <Input
                  type="email"
                  placeholder="Your email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  required
                />

                <Textarea
                  placeholder="Your message"
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  rows={5}
                  required
                />

                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
