"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import DeveloperRoom from "@/components/3d/DeveloperRoom";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

/* ---------------- LOADING SCREEN ---------------- */

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-[#050510] flex flex-col items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-violet-500/20 border-t-violet-500 rounded-full mb-6"
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-sm"
      >
        Loading experience...
      </motion.p>
    </div>
  );
}

/* ---------------- PAGE ---------------- */

export default function Page() {
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const mainRef = useRef<HTMLDivElement | null>(null);

  /* ---------- INITIAL EFFECTS ---------- */

  useEffect(() => {
    // Theme restore
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    // Reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setShowIntro(false);
      setIntroComplete(true);
    }

    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  /* ---------- ACTIONS ---------- */

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev;

      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }

      return next;
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ---------- LOADING ---------- */

  if (isLoading) return <LoadingScreen />;

  /* ---------- RENDER ---------- */

  return (
    <div className="min-h-screen">
      {/* 3D INTRO */}
      <AnimatePresence>
        {showIntro && !introComplete && (
          <DeveloperRoom
            onComplete={() => {
              setIntroComplete(true);
              setTimeout(() => setShowIntro(false), 500);
            }}
            onSkip={() => {
              setIntroComplete(true);
              setShowIntro(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <motion.div
        ref={mainRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-black"
      >
        <Navbar
          scrollToSection={scrollToSection}
          // isDark={isDark}
          // toggleTheme={toggleTheme}
        />

        <main>
          <Hero scrollToSection={scrollToSection} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer scrollToTop={scrollToTop} />
      </motion.div>
    </div>
  );
}
