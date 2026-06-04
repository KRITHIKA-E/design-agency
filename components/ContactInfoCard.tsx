"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface ContactInfoCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  delay?: number;
}

export default function ContactInfoCard({
  icon: Icon,
  title,
  value,
  delay = 0,
}: ContactInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay, duration: 0.55 }}
      className="flex flex-col items-center justify-center gap-4 p-6 rounded-lg bg-slate-900/50 border border-purple-500/20 text-center hover:border-purple-500/50 transition-smooth"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/20">
        <Icon className="w-6 h-6 text-purple-400" aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2 text-slate-50">{title}</h3>
        <p className="text-slate-400">{value}</p>
      </div>
    </motion.div>
  );
}
