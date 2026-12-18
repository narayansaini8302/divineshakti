"use client";

import { MotionConfig } from "framer-motion";

export default function AppShell({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
