import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

/* -------------------- TYPES -------------------- */

interface Project {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  featured: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  isInView: boolean;
}

/* -------------------- DATA -------------------- */

const projects: Project[] = [
  {
    title: "ERP Accounting Software",
    description:
      "Full-stack ERP system with dynamic JSON-based UI rendering. Desktop executable with comprehensive accounting, inventory, and reporting features.",
    tags: ["Django", "Flutter", "PostgreSQL", "JSON UI", "Desktop App"],
    gradient: "from-violet-600 to-blue-600",
    featured: true,
  },
  {
    title: "Instagram-like Social Media",
    description:
      "Complete social media platform with real-time features, WebRTC video calling, SFU live streaming, and NSFW AI content moderation using AWS S3.",
    tags: ["Django", "Flutter", "WebRTC", "WebSocket", "SFU", "NSFW AI", "AWS S3"],
    gradient: "from-pink-600 to-rose-600",
    featured: true,
  },
  {
    title: "CRM Call Recording System",
    description:
      "Real-time CRM with WebSocket communication, call recording management, and advanced analytics for customer interactions.",
    tags: ["Django", "Flutter", "PostgreSQL", "WebSocket", "Call Recording"],
    gradient: "from-emerald-600 to-teal-600",
    featured: true,
  },
  {
    title: "Bank Statement Extractor",
    description:
      "AI-powered OCR system using Docling and ML models to extract structured data from bank statements with 95%+ accuracy.",
    tags: ["OCR", "Docling", "PyTorch", "OpenCV", "AI/ML"],
    gradient: "from-blue-600 to-cyan-600",
    featured: true,
  },
  {
    title: "Object Detection Mobile App",
    description:
      "Flutter mobile app with ONNX model inference on device GPU for real-time object detection and computer vision tasks.",
    tags: ["Flutter", "ONNX", "Mobile GPU", "Object Detection", "AI"],
    gradient: "from-orange-600 to-amber-600",
    featured: false,
  },
  {
    title: "Billing Management System",
    description:
      "Modern billing and invoicing platform with automated calculations, PDF generation, and multi-tenant support.",
    tags: ["React", ".NET", "PostgreSQL", "Invoicing", "PDF"],
    gradient: "from-indigo-600 to-purple-600",
    featured: false,
  },
  {
    title: "Feedback Management System",
    description:
      "Customer feedback collection and analytics platform with sentiment analysis and reporting dashboards.",
    tags: ["React", ".NET", "PostgreSQL", "Analytics", "Sentiment"],
    gradient: "from-sky-600 to-blue-600",
    featured: false,
  },
];

/* ---------------- PROJECT CARD ---------------- */

function ProjectCard({ project, index, isInView }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className={`group relative rounded-2xl overflow-hidden`}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/[0.02]" />
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 
                    group-hover:opacity-10 transition-opacity duration-500`}
      />

      {/* Border */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 
                      group-hover:border-white/20 transition-colors duration-300" />

      {/* Content */}
      <div className="relative p-6 md:p-8 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} 
                        flex items-center justify-center opacity-80 
                        group-hover:opacity-100 transition-opacity`}
          >
            <span className="text-xl font-bold text-white">
              {project.title.charAt(0)}
            </span>
          </div>

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center
                         hover:bg-white/10 transition-colors border border-white/10"
            >
              <Github className="w-4 h-4 text-gray-400" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center
                         hover:bg-white/10 transition-colors border border-white/10"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </motion.button>
          </div>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-bold text-white mb-3 group-hover:text-transparent 
                     group-hover:bg-gradient-to-r group-hover:from-violet-400 
                     group-hover:to-blue-400 group-hover:bg-clip-text transition-all"
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium
                         bg-white/5 text-gray-400 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hover Arrow */}
        <div
          className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 
                     transition-opacity duration-300"
        >
          <ArrowUpRight className="w-6 h-6 text-violet-400" />
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------- MAIN -------------------- */

export default function Projects() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background - Perfect continuity */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-950 to-black" />

      {/* Subtle glows for depth */}
      <div className="absolute top-1/4 -left-32 w-72 h-72 bg-violet-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-72 h-72 bg-indigo-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Full-stack applications showcasing expertise in real-time systems, AI/ML, 
            and cross-platform development.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
