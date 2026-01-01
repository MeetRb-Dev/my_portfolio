import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import ParticleBackground from "../ui/ParticleBackground";

/* -------------------- TYPES -------------------- */

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

/* ------------------ COMPONENT ------------------ */

export default function Hero({ scrollToSection }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-gray-900" />
      
      {/* Particle Network */}
      <ParticleBackground />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] animate-pulse" />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                     bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-gray-300">
            Available for opportunities
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
                     font-bold text-white mb-6 leading-tight"
        >
          Building Scalable
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 
                           bg-clip-text text-transparent">
            Backend Systems
          </span>
          <br />
          & Production-Ready
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-400 
                           bg-clip-text text-transparent">
            AI Solutions
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Python Developer | AI & ML Engineer
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 
                       rounded-full text-white font-semibold text-lg
                       hover:from-violet-500 hover:to-blue-500 
                       transition-all duration-300 shadow-lg shadow-violet-500/25
                       hover:shadow-violet-500/40 hover:scale-105"
          >
            <span className="flex items-center gap-2">
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="group px-8 py-4 bg-white/5 backdrop-blur-sm 
                       border border-white/20 rounded-full 
                       text-white font-semibold text-lg
                       hover:bg-white/10 hover:border-white/30
                       transition-all duration-300 hover:scale-105"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Contact Me
            </span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
