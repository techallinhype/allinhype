"use client";

import { motion, Variants } from "framer-motion";

import { cn } from "@/utils/cn";

interface StaggerTextProps {
  text: string;
  className?: string;
  onCompleteAnimation?: () => void;
}

const StaggerText = ({
  text,
  className = "",
  onCompleteAnimation,
}: StaggerTextProps) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.5 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      onAnimationComplete={onCompleteAnimation}
    >
      {words.map((word, index) => {
        return word === "//n" ? (
          <br key={index} className="inline-block" />
        ) : (
          <motion.span
            key={index}
            variants={child as Variants}
            className={cn("inline-block mr-2")}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.div>
  );
};

export default StaggerText;
