"use client";

import { Children, ReactNode, isValidElement } from "react";
import { motion, Variants } from "framer-motion";

import { cn } from "@/utils/cn";

interface StaggerLineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  onAnimationComplete?: () => void;
}

const StaggerLine = ({
  children,
  className = "",
  delay = 0.2,
  staggerDelay = 0.5,
  onAnimationComplete,
}: StaggerLineProps) => {
  const lines: ReactNode[] = [];
  let currentLine: ReactNode[] = [];

  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === "br") {
      if (currentLine.length > 0) {
        lines.push(currentLine);
        currentLine = [];
      }
    } else {
      currentLine.push(child);
    }
  });

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const lineVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className={cn("block", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      onAnimationComplete={onAnimationComplete}
      transition={{
        delay,
        ease: "easeOut",
      }}
    >
      {lines.map((line, index) => (
        <motion.div
          key={index}
          variants={lineVariants as Variants}
          className="block overflow-hidden"
        >
          <motion.div className="block">{line}</motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StaggerLine;
