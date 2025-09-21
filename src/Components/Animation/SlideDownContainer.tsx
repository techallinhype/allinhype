"use client";

import { motion } from "framer-motion";

import { cn } from "@/utils/cn";

export default function SlideDownContainer({
  children,
  className,
  delay = 1.8,
  y = -100,
  onAnimationComplete,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
  y?: number;
  onAnimationComplete?: () => void;
}) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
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
