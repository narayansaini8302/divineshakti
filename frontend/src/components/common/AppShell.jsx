"use client";

import { MotionConfig } from "framer-motion";
import CursorGlow from "@/components/common/CursorGlow";

export default function AppShell({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      {children}
    </MotionConfig>
  );
}
