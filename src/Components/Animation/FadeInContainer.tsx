"use client";

import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

export default function FadeInContainer({
  children,
  delay = 0.1,
  className,
  onAnimationComplete,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  onAnimationComplete?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className={cn(className)}
      onAnimationComplete={onAnimationComplete}
    >
      {children}
    </motion.div>
  );
}
