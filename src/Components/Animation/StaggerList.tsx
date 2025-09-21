"use client";

import React, { ReactNode, useEffect } from "react";
import { motion, useAnimate, stagger, useInView } from "framer-motion";

export interface StaggerListProps {
  children: ReactNode;
  className?: string;
  direction?: "horizontal" | "vertical";
  staggerDelay?: number;
  initialDelay?: number;
}

const StaggerList = ({
  children,
  className = "",
  direction = "horizontal",
  staggerDelay = 0.1,
  initialDelay = 0.1,
}: StaggerListProps) => {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const animateItems = async () => {
      // Reset initial state
      await animate(
        "li",
        {
          opacity: 0,
          x: direction === "horizontal" ? -20 : 0,
          y: direction === "vertical" ? -20 : 0,
          scale: 0.95,
        },
        { duration: 0 }
      );

      // Animate items with stagger
      await animate(
        "li",
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        },
        {
          type: "spring",
          stiffness: 100,
          damping: 20,
          delay: stagger(staggerDelay, { startDelay: initialDelay }),
        }
      );
    };

    animateItems();
  }, [animate, direction, initialDelay, staggerDelay, isInView]);

  const childrenArray = React.Children.toArray(children);

  return (
    <motion.ul ref={scope} className={className}>
      {childrenArray.map((child, index) => (
        <motion.li
          key={index}
          className="list-none"
          whileHover={{
            scale: 1.05,
            transition: { type: "spring", damping: 12, stiffness: 200 },
          }}
        >
          {child}
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default StaggerList;
