"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";
import GradientText from "@/Components/GradientText/GradientText";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    image: "/01.png",
    id: "01/3",
    title: "Spot Trading",
    description:
      "Spot trading on the AIL platform allows users to instantly buy and sell cryptocurrencies at real-time market prices, ensuring fast execution without delays. The platform provides a user-friendly interface with secure transactions, making it ideal for both beginners and experienced traders.",
  },

  {
    image: "/02.png",
    id: "02/3",
    title: "Perpetual Trading",
    description:
      "Perpetual trading on the AIL platform lets users trade crypto derivatives with leverage, without expiry dates, giving them flexibility to long or short positions anytime. It provides advanced risk management tools and deep liquidity for smooth, efficient trading.",
  },

  {
    image: "/03.png",
    id: "03/3",
    title: "Refferal",
    description:
      "The AIL referral program rewards users for inviting friends to the platform, offering bonuses or commission on their trading activity. It’s a simple way to earn extra income while helping others start their trading journey.",
  },
];

export default function ScrollSlideSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useGSAP(() => {
    if (!contentRef.current) return;

    // Create a master timeline for all slide transitions
    const masterTl = gsap.timeline({
      paused: true,
      scrollTrigger: {
        trigger: "#scroll-slide-section",
        start: "top top",
        end: `+=${window.innerHeight * slides.length}`,
        pin: "#scroll-slide-section",
        pinSpacing: true,
        scrub: 0.5,
      },
    });

    // Create transitions for each slide
    slides.forEach((_, index) => {
      if (index === 0) {
        // First slide - just set initial state
        masterTl.set(
          contentRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
          },
          0
        );
      } else {
        // Transition out previous slide
        masterTl
          .to(
            contentRef.current,
            {
              opacity: 0,
              y: -30,
              scale: 0.95,
              duration: 0.5,
              ease: "power2.inOut",
            },
            index - 0.5
          )
          // Transition in new slide
          .set(
            contentRef.current,
            {
              y: 30,
            },
            index - 0.01
          )
          .to(
            contentRef.current,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              ease: "power2.inOut",
              onReverseComplete: () => {
                setCurrentSlide(index - 1);
              },
              onStart: () => {
                setCurrentSlide(index);
                console.log("reverse complete");
              },
            },
            index
          );
      }
    });
  });

  return (
    <div
      id="scroll-slide-section"
      className="w-full max-h-screen z-10 overflow-hidden"
    >
      <div className={cn(styles.wrapper, "py-4 md:py-24")} />
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div
            className={cn(
              styles.innerWrapperNoDisplay,
              "flex flex-col md:flex-row gap-4 not-md:py-10"
            )}
          >
            <div
              className={cn(
                styles.wrapper,
                "relative not-md:overflow-hidden md:h-auto w-full md:max-w-[320px] order-2 md:order-1"
              )}
            >
              <div className={cn("relative h-full w-full")}>
                <img
                  src={slides[currentSlide].image}
                  alt="min-app-1"
                  className="object-contain w-full"
                />
              </div>
              <div className={cn(styles.corner, styles.topRight)} />
              <div className={cn(styles.corner, styles.bottomRight)} />
            </div>
            <div
              ref={contentRef}
              className="p-4 md:p-20 flex-1 flex flex-col justify-center order-1 md:order-2"
            >
              <p className="not-md:text-center text-[28px] md:text-[48px] font-semibold text-[#447F72]">
                {slides[currentSlide].id}
              </p>
              <GradientText
                as="span"
                className="not-md:text-center text-[36px] md:text-[60px] font-semibold mb-8 md:mb-4"
              >
                {slides[currentSlide].title}
              </GradientText>
              <p className="not-md:text-center md:max-w-[400px] text-justify text-white-100/[72%] text-body-1">
                {slides[currentSlide].description}
              </p>
            </div>
          </div>
          <div className={cn(styles.corner, styles.topLeft)} />
          <div className={cn(styles.corner, styles.topRight)} />
          <div className={cn(styles.corner, styles.bottomLeft)} />
          <div className={cn(styles.corner, styles.bottomRight)} />
        </div>
      </div>
      <div className={cn(styles.wrapper, "py-4 md:py-24")} />
    </div>
  );
}
