// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import {
//   Server,
//   Database,
//   Wifi,
//   Code,
//   Brain,
//   Eye,
//   FileSearch,
//   Cpu,
//   Camera,
//   Smartphone,
//   Monitor,
//   Palette,
//   Layout,
// } from 'lucide-react';

// /* -------------------- TYPES -------------------- */

// interface Skill {
//   name: string;
//   icon: React.ElementType;
// }

// interface SkillCardProps {
//   skill: Skill;
//   index: number;
//   isInView: boolean;
// }

// /* -------------------- DATA -------------------- */

// const backendSkills: Skill[] = [
//   { name: "Python", icon: Code },
//   { name: "Django", icon: Server },
//   { name: "Flask", icon: Server },
//   { name: "FastAPI", icon: Server },
//   { name: "REST APIs", icon: Wifi },
//   { name: "WebSockets", icon: Wifi },
//   { name: "PostgreSQL", icon: Database },
//   { name: "SQLite", icon: Database },
// ];

// const frontendSkills: Skill[] = [
//   { name: "React", icon: Monitor },
//   { name: "TypeScript", icon: Code },
//   { name: "Tailwind CSS", icon: Palette },
//   { name: "Framer Motion", icon: Layout },
//   { name: "Next.js", icon: Smartphone },
//   { name: "shadcn/ui", icon: Layout },
// ];

// const aiSkills: Skill[] = [
//   { name: "PyTorch", icon: Brain },
//   { name: "OCR Systems", icon: Eye },
//   { name: "Document AI", icon: FileSearch },
//   { name: "ONNX Runtime", icon: Cpu },
//   { name: "OpenCV", icon: Camera },
//   { name: "Model Training", icon: Brain },
// ];

// /* ------------------ SKILL CARD ------------------ */

// function SkillCard({ skill, index, isInView }: SkillCardProps) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={isInView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       whileHover={{ scale: 1.02, y: -2 }}
//       className="group relative p-4 rounded-xl bg-white/5 border border-white/10
//                  hover:border-violet-500/30 transition-all duration-300"
//     >
//       <div className="flex items-center gap-3">
//         <div
//           className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20
//                      flex items-center justify-center group-hover:from-violet-500/30
//                      group-hover:to-blue-500/30 transition-all"
//         >
//           <skill.icon className="w-5 h-5 text-violet-400" />
//         </div>

//         <div className="flex-1">
//           <h4 className="text-white font-medium text-sm">{skill.name}</h4>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// /* -------------------- MAIN -------------------- */

// export default function Skills() {
//   const ref = useRef<HTMLDivElement | null>(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   return (
//     <section id="skills" className="relative py-32 overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-gray-900" />

//       <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
//             Technical Expertise
//           </span>
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
//             Skills & Technologies
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
//         </motion.div>

//         {/* Skills Grid */}
//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* Backend */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={isInView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent
//                        border border-white/10"
//           >
//             <h3 className="text-xl font-bold text-white mb-8">
//               Backend Engineering
//             </h3>

//             <div className="space-y-4">
//               {backendSkills.map((skill, index) => (
//                 <SkillCard
//                   key={skill.name}
//                   skill={skill}
//                   index={index}
//                   isInView={isInView}
//                 />
//               ))}
//             </div>
//           </motion.div>

//           {/* Frontend */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={isInView ? { opacity: 1, scale: 1 } : {}}
//             transition={{ duration: 0.8, delay: 0.3 }}
//             className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent
//                        border border-white/10"
//           >
//             <h3 className="text-xl font-bold text-white mb-8">
//               Frontend Development
//             </h3>

//             <div className="space-y-4">
//               {frontendSkills.map((skill, index) => (
//                 <SkillCard
//                   key={skill.name}
//                   skill={skill}
//                   index={index}
//                   isInView={isInView}
//                 />
//               ))}
//             </div>
//           </motion.div>

//           {/* AI / ML */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={isInView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent
//                        border border-white/10"
//           >
//             <h3 className="text-xl font-bold text-white mb-8">
//               AI / Machine Learning
//             </h3>

//             <div className="space-y-4">
//               {aiSkills.map((skill, index) => (
//                 <SkillCard
//                   key={skill.name}
//                   skill={skill}
//                   index={index}
//                   isInView={isInView}
//                 />
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* =====================================================
   TYPES
===================================================== */

interface Skill {
  name: string;
  logo: string;
  invert?: boolean;
}

interface SkillCardProps {
  skill: Skill;
  index: number;
  isInView: boolean;
}

interface SkillSectionProps {
  title: string;
  skills: Skill[];
  gradient: string;
  isInView: boolean;
}

/* =====================================================
   SKILLS DATA
===================================================== */

const frontendSkills: Skill[] = [
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    invert: true,
  },
  {
    name: "Flutter",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  },
  {
    name: "Tailwind CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
];

const backendSkills: Skill[] = [
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Django",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    invert: true,
  },
  {
    name: "FastAPI",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "Flask",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
    invert: true,
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
];

const aiSkills: Skill[] = [
  {
    name: "PyTorch",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },
  {
    name: "TensorFlow",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  {
    name: "OpenCV",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  },
  {
    name: "NumPy",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  },
  {
    name: "Pandas",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    invert: true,
  },
];

/* =====================================================
   COMPONENTS
===================================================== */

function SkillCard({ skill, index, isInView }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-4 p-3 rounded-lg
                 bg-white/5 border border-white/10
                 hover:bg-white/10 transition-all"
    >
      <div className="w-10 h-10 flex items-center justify-center
                      bg-white/10 rounded-md">
        <img
          src={skill.logo}
          alt={skill.name}
          className={`w-7 h-7 object-contain ${
            skill.invert ? "invert" : ""
          }`}
        />
      </div>

      <span className="text-white text-sm font-medium">
        {skill.name}
      </span>
    </motion.div>
  );
}

function SkillSection({
  title,
  skills,
  gradient,
  isInView,
}: SkillSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45 }}
      className="p-6 rounded-2xl
                 bg-gradient-to-br from-white/[0.07] to-white/[0.02]
                 border border-white/10 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-1 h-6 rounded-full ${gradient}`} />
        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>
      </div>

      <div className="space-y-2">
        {skills.map((skill: Skill, index: number) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            index={index}
            isInView={isInView}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* =====================================================
   MAIN SECTION
===================================================== */

export default function Skills() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <section
      id="skills"
      className="relative py-32 overflow-hidden"
    >
      {/* Background - Exactly like reference */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-gray-900" />

      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 -left-40 w-80 h-80
                      bg-violet-600/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-1/3 -right-40 w-80 h-80
                      bg-indigo-600/10 rounded-full blur-[140px]" />

      <div
        ref={ref}
        className="relative z-10 max-w-6xl mx-auto px-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full
                       bg-violet-500/10 border border-violet-500/20
                       text-violet-400 text-sm font-semibold
                       uppercase tracking-widest"
          >
            Skills
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl
                         font-bold text-white tracking-tight">
            Technologies I Work With
          </h2>

          <p className="mt-4 max-w-xl mx-auto text-white/50">
            Frontend, backend, and AI/ML technologies I use
            to build modern, scalable systems
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <SkillSection
            title="Frontend"
            skills={frontendSkills}
            gradient="bg-gradient-to-b from-cyan-400 to-blue-500"
            isInView={isInView}
          />

          <SkillSection
            title="Backend"
            skills={backendSkills}
            gradient="bg-gradient-to-b from-green-400 to-emerald-500"
            isInView={isInView}
          />

          <SkillSection
            title="AI / ML"
            skills={aiSkills}
            gradient="bg-gradient-to-b from-orange-400 to-red-500"
            isInView={isInView}
          />
        </div>
      </div>
    </section>
  );
}
