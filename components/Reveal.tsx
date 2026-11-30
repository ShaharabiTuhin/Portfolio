"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}
