"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";

export interface FooterProps {
  scrollToTop: () => void;
}

export default function Footer({ scrollToTop }: FooterProps) {
  return (
    <footer className="relative py-12 bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Meet Bodhanwala
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Python Developer | AI & ML Engineer
            </p>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>© {new Date().getFullYear()}</span>
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 
                       flex items-center justify-center text-gray-400 
                       hover:text-violet-400 hover:border-violet-500/50 
                       transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>

        </div>
      </div>
    </footer>
  );
}
