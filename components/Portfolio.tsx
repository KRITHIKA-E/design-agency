"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export default function Portfolio() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55 },
    },
  };

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-purple-950/20"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          heading={
            <>
              Featured <span className="gradient-text">Projects</span>
            </>
          }
          description="Explore our latest work and see how we bring ideas to life"
        />

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-xl overflow-hidden bg-slate-900/50 border border-purple-500/20 hover:border-purple-500/50 transition-smooth"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-smooth duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-smooth" />
              </div>

              {/* Content */}
              <div className="relative p-6">
                {/* Category Badge */}
                <div className="inline-block mb-3 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                  <span className="text-purple-300 text-xs font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-2 text-slate-50 group-hover:text-purple-300 transition-smooth">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* Link */}
                <a
                  href={project.link}
                  className="inline-flex items-center text-purple-400 hover:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-smooth group/link text-sm font-medium"
                >
                  View Project
                  <ExternalLink className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-smooth" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <button className="px-8 py-3 rounded-lg border-2 border-purple-500 text-purple-300 font-semibold hover:bg-purple-500/10 transition-smooth">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  );
}
