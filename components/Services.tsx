"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { services } from "@/data/services";

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55 },
    },
    hover: {
      y: -10,
      transition: { duration: 0.25 },
    },
  };

  return (
    <section
      id="services"
      className="scroll-mt-24 py-24 px-4 sm:px-6 lg:px-8 bg-slate-950"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          heading={
            <>
              Our <span className="gradient-text">Services</span>
            </>
          }
          description="We provide comprehensive digital solutions tailored to your unique business needs"
        />

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover="hover"
                className="group relative p-8 rounded-2xl bg-slate-900/50 border border-purple-500/20 hover:border-purple-500/50 transition-smooth backdrop-blur-sm"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-4 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-smooth">
                    <IconComponent
                      className="w-6 h-6 text-purple-400"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-slate-50 group-hover:text-purple-300 transition-smooth">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <a
                    href="#contact"
                    className="inline-flex items-center text-purple-400 hover:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-smooth group/link"
                  >
                    Learn more
                    <span className="ml-2 group-hover/link:translate-x-1 transition-smooth">
                      →
                    </span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
