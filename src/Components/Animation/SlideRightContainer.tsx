"use client";

import { motion } from "framer-motion";

import { cn } from "@/utils/cn";

export default function SlideRightContainer({
  children,
  delay = 0.3,
  className,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
