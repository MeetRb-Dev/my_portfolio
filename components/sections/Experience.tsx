"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Rocket,
  Code2,
  Brain,
  Zap,
  Trophy,
  Building2,
} from "lucide-react";

/* -------------------- TYPES -------------------- */

type TimelineItemType = {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  achievements: string[];
};

/* -------------------- DATA -------------------- */

const timeline: TimelineItemType[] = [
  {
    year: "2025 – Present",
    title: "Expanding into AI/ML & Flutter",
    description:
      "Currently deepening expertise in AI/ML systems and Flutter application development, focusing on production-ready AI models and cross-platform solutions.",
    icon: Brain,
    color: "from-violet-500 to-purple-500",
    achievements: ["AI / ML Systems", "OCR Pipelines", "ONNX Optimization", "Flutter"],
  },
  {
    year: "Oct 2024 – Present",
    title: "Python Developer · Digital Dreams Infotech",
    description:
      "Working as a Python Developer building scalable backend systems, real-time communication platforms, and WebRTC-based solutions.",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
    achievements: [
      "Python Frameworks",
      "Django & FastAPI",
      "WebSockets",
      "WebRTC",
      "SFU Architecture",
    ],
  },
  {
    year: "Jul 2024 – Oct 2024",
    title: "Software Engineer · Sun Software",
    description:
      "Converted internship into a full-time role, contributing to production projects and strengthening frontend-backend integration.",
    icon: Building2,
    color: "from-cyan-500 to-teal-500",
    achievements: [
      "React",
      ".NET Backend",
      "Production Systems",
      "API Integration",
    ],
  },
  {
    year: "Jan 2024 – Jul 2024",
    title: "Software Developer Intern · Sun Software",
    description:
      "Started professional journey as a software development intern, learning frontend and backend technologies while working on real-world projects.",
    icon: Code2,
    color: "from-teal-500 to-green-500",
    achievements: [
      "React Fundamentals",
      ".NET Basics",
      "Team Collaboration",
      "Project Work",
    ],
  },
  {
    year: "Before 2024",
    title: "Python & Backend Foundations",
    description:
      "Built strong foundations in Python programming, backend logic, and problem-solving through self-driven learning and experimentation.",
    icon: Rocket,
    color: "from-green-500 to-emerald-500",
    achievements: [
      "Python Basics",
      "Flask",
      "Backend Logic",
      "Problem Solving",
    ],
  },
];

/* ---------------- TIMELINE ITEM ---------------- */

function TimelineItem({
  item,
  index,
  isInView,
}: {
  item: TimelineItemType;
  index: number;
  isInView: boolean;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative flex gap-10 items-center ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      } flex-col`}
    >
      {/* Card */}
      <div className="flex-1">
        <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <div
            className={`absolute -top-3 ${
              isEven ? "left-6" : "right-6"
            } px-4 py-1 rounded-full bg-gradient-to-r ${item.color}
            text-xs font-bold text-white`}
          >
            {item.year}
          </div>

          <div
            className={`w-14 h-14 mb-4 rounded-xl bg-gradient-to-br ${item.color}
            flex items-center justify-center`}
          >
            <item.icon className="w-7 h-7 text-white" />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">
            {item.title}
          </h3>

          <p className="text-gray-400 text-sm mb-4 leading-relaxed">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {item.achievements.map((ach) => (
              <span
                key={ach}
                className="px-3 py-1 text-xs rounded-full bg-white/5
                border border-white/10 text-gray-400"
              >
                {ach}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CENTER DOT */}
      <div className="hidden md:flex relative z-10">
        <div
          className={`w-4 h-4 rounded-full bg-gradient-to-r ${item.color}
          ring-4 ring-black`}
        />
      </div>

      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

/* -------------------- MAIN -------------------- */

export default function Experience() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      {/* SAME BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-gray-900" />

      {/* SAME GLOWS */}
      <div className="absolute top-1/3 -left-40 w-80 h-80 bg-violet-600/10 blur-[140px]" />
      <div className="absolute bottom-1/3 -right-40 w-80 h-80 bg-indigo-600/10 blur-[140px]" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-violet-400 text-sm uppercase tracking-widest">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Learning & Professional Growth
          </h2>
        </motion.div>

        {/* TIMELINE WRAPPER */}
        <div className="relative">
          {/* CENTER LINE */}
          <div
            className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 
                       w-px h-full bg-gradient-to-b 
                       from-white/5 via-white/20 to-white/5"
          />

          <div className="space-y-20 relative z-10">
            {timeline.map((item, index) => (
              <TimelineItem
                key={item.year}
                item={item}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-full
            bg-white/5 border border-white/10 backdrop-blur-sm">
            <Trophy className="text-violet-400" />
            <span className="text-white font-medium">
              Actively building real-world backend & AI-driven systems
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
