"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.5 });

  const background = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(197, 168, 117, 0.28), rgba(51, 65, 85, 0.07) 48%, transparent 72%)`;

  useEffect(() => {
    const handleMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ background, opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed inset-0 z-[45] transition-opacity duration-300"
    />
  );
}
