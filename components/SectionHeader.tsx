"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  heading: ReactNode;
  description: string;
  className?: string;
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export default function SectionHeader({
  heading,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUpVariants}
      className={`text-center mb-16 ${className}`}
    >
      <h2 className="text-4xl sm:text-5xl font-bold mb-4">{heading}</h2>
      <p className="text-slate-400 max-w-2xl mx-auto text-lg">{description}</p>
    </motion.div>
  );
}
