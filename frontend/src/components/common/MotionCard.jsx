"use client";

import { motion } from "framer-motion";

export default function MotionCard({ children, className = "", y = -4 }) {
  return (
    <motion.div
      whileHover={{ y }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`h-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
