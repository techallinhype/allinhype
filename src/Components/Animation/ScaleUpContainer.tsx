"use client";

import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

export default function ScaleUpContainer({
  children,
  className,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={cn(className)}
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ duration: 0.5, repeat: Infinity, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
