"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950/30 to-slate-950">
      {/* Animated background elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: [0.25, 0.25, 0.25, 0.25] }}
        className="hidden md:block absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: [0.25, 0.25, 0.25, 0.25] }}
        className="hidden md:block absolute bottom-0 right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Tagline */}
        <motion.div variants={itemVariants}>
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/50">
            <span className="text-purple-300 text-sm font-medium">
              🚀 Welcome to Nova Studio
            </span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="block text-slate-50 mb-2">Digital Design</span>
          <span className="gradient-text">Perfection Awaits</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 mb-8 leading-relaxed"
        >
          Transform your vision into stunning digital experiences. We create
          beautiful, functional, and innovative solutions for your brand.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            type="button"
            className="px-8 py-4 bg-gradient-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-smooth transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 flex items-center gap-2 group"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-smooth" />
          </button>
          <Link
            href="#services"
            className="px-8 py-4 border-2 border-purple-500 text-purple-300 font-semibold rounded-lg hover:bg-purple-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-smooth"
          >
            Learn More
          </Link>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mt-16"
        >
          <div className="inline-block text-slate-400 text-sm">
            ↓ Scroll to explore our work
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
