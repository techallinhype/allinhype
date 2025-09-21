"use client";

import React, { ReactNode } from "react";
import { motion, TargetAndTransition, Variants } from "framer-motion";

import { cn } from "@/utils/cn";

interface StaggerListGeneralProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  staggerDelay?: number;
  initialDelay?: number;
  itemClassName?: string;
}

const StaggerListGeneral = ({
  children,
  className = "",
  direction = "up",
  staggerDelay = 0.15,
  initialDelay = 0.2,
  itemClassName = "",
}: StaggerListGeneralProps) => {
  const childrenArray = React.Children.toArray(children);

  const getDirectionValues = () => {
    switch (direction) {
      case "up":
        return { x: 0, y: 30 };
      case "down":
        return { x: 0, y: -30 };
      case "left":
        return { x: 30, y: 0 };
      case "right":
        return { x: -30, y: 0 };
      default:
        return { x: 0, y: 30 };
    }
  };

  const { x: initialX, y: initialY } = getDirectionValues();

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: initialX,
      y: initialY,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: 0.6,
      },
    },
  };

  const hoverVariants = {
    scale: 1.02,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 200,
    },
  };

  return (
    <motion.div
      className={cn("block", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {childrenArray.map((child, index) => (
        <motion.div
          key={index}
          variants={itemVariants as Variants}
          whileHover={hoverVariants as TargetAndTransition}
          className={cn("block", itemClassName)}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StaggerListGeneral;
