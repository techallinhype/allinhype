"use client";

import { motion } from "framer-motion";

import { cn } from "@/utils/cn";

export default function SlideUpContainer({
  children,
  className,
  delay = 1.8,
  onAnimationComplete,
  once = true,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
  onAnimationComplete?: () => void;
  once?: boolean;
}) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once }}
      transition={{
        duration: 0.5,
        delay,
        ease: "easeOut",
      }}
      onAnimationComplete={onAnimationComplete}
    >
      {children}
    </motion.div>
  );
}
