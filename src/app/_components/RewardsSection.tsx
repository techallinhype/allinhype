"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import GradientText from "@/Components/GradientText/GradientText";
import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";
import Card from "@/Components/Card/Card";
import FadeInContainer from "@/Components/Animation/FadeInContainer";

const rewards = [
  {
    title: "Earn points → tokens",
    description: "(from trading, referrals, sharing)",
    image: "/star.svg",
  },
  {
    title: "Climb tiers & leaderboards",
    description: "(Bronze → Diamond)",
    image: "/achievement.svg",
  },
  {
    title: "Convert points to ALLINHYPE tokens",
    description: "(at launch)",
    image: "/goldcoin.svg",
  },
];

// Animated Digit Component
function AnimatedDigit({
  digit,
  className,
  isMinute = false,
}: {
  digit: string;
  className: string;
  isMinute?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentDigitRef = useRef<HTMLDivElement>(null);
  const nextDigitRef = useRef<HTMLDivElement>(null);
  const [displayDigit, setDisplayDigit] = useState(digit);
  const [isAnimating, setIsAnimating] = useState(false);

  useGSAP(() => {
    if (digit !== displayDigit && !isAnimating && isMinute) {
      setIsAnimating(true);

      // Create a timeline for smoother animation
      const tl = gsap.timeline({
        onComplete: () => {
          setIsAnimating(false);
        },
      });

      // Set initial positions
      if (nextDigitRef.current) {
        gsap.set(nextDigitRef.current, { y: -100, opacity: 1 });
        nextDigitRef.current.textContent = digit;
      }

      // Animate current digit out and next digit in simultaneously
      tl.to(
        currentDigitRef.current,
        {
          y: 100,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        },
        0
      )
        .to(
          nextDigitRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power2.inOut",
          },
          0.1
        )
        .call(
          () => {
            // Update state in the middle of animation to avoid glitch
            setDisplayDigit(digit);
          },
          [],
          0.2
        )
        .set(
          currentDigitRef.current,
          {
            y: 0,
            opacity: 1,
          },
          0.4
        )
        .set(
          nextDigitRef.current,
          {
            y: -100,
            opacity: 0,
          },
          0.4
        );
    } else if (!isMinute) {
      // For non-minute digits, just update immediately
      setDisplayDigit(digit);
    }
  }, [digit, displayDigit, isAnimating, isMinute]);

  return (
    <Card className={className}>
      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
      >
        <div
          ref={currentDigitRef}
          className="absolute text-semibold text-headline-5 text-[#7FFFD4] tabular-nums"
        >
          {displayDigit}
        </div>
        <div
          ref={nextDigitRef}
          className="absolute text-semibold text-headline-5 text-[#7FFFD4] tabular-nums opacity-0"
        >
          {digit}
        </div>
      </div>
    </Card>
  );
}

export default function RewardsSection() {
  return (
    <div id="rewards" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className={cn(styles.horizentalWrapper, "px-8 pt-12 pb-4")}>
            <FadeInContainer>
              <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
                Rewards &
              </p>
              <GradientText
                as="span"
                className="text-[36px] md:text-[60px] font-semibold text-center"
              >
                Gamification
              </GradientText>
            </FadeInContainer>
            <div className={cn(styles.corner, styles.topLeft)} />
            <div className={cn(styles.corner, styles.topRight)} />
            <div className={cn(styles.corner, styles.bottomLeft)} />
            <div className={cn(styles.corner, styles.bottomRight)} />
          </div>
        </div>
      </div>
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className="flex flex-col md:flex-row w-full">
            <div className="order-2 md:order-1 flex-[1.2] py-10 flex items-center md:p-10 w-full">
              <ul className="flex flex-col gap-4 w-full">
                {rewards.map((reward) => (
                  <li
                    key={reward.title}
                    className="flex flex-row gap-6 items-center not-last:border-b border-white-100/10 pb-4 px-4 group"
                  >
                    <div className="flex-[0.5] reward-img">
                      <Image
                        src={reward.image}
                        alt={reward.title}
                        width={80}
                        height={80}
                        className="group-hover:rotate-3 group-hover:translate-x-2 transition-all duration-300"
                      />
                    </div>
                    <div className="flex-[3] flex flex-col gap-4">
                      <p className="font-semibold text-body-1 md:text-headline-7">
                        {reward.title}
                      </p>
                      <p className="text-body-2 md:text-body-1 font-medium text-white-100/[72%]">
                        {reward.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={cn(
                "order-1 md:order-2 flex-1 py-10 md:px-20",
                styles.circle
              )}
            >
              <NextDistribution />
            </div>
          </div>
          <div className={cn(styles.corner, styles.topLeft)} />
          <div className={cn(styles.corner, styles.topRight)} />
          <div className={cn(styles.corner, styles.bottomLeft)} />
          <div className={cn(styles.corner, styles.bottomRight)} />
        </div>
      </div>
    </div>
  );
}

function NextDistribution() {
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 3,
    minutes: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes } = prev;

        if (minutes > 0) {
          minutes--;
        } else {
          minutes = 59;
          if (hours > 0) {
            hours--;
          } else {
            hours = 23;
            if (days > 0) {
              days--;
            }
          }
        }

        return { days, hours, minutes };
      });
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={
        "bg-[#97FCE4]/5 backdrop-blur-3xl rounded-[32px] py-12 px-8 w-full relative overflow-hidden"
      }
    >
      <Image
        src="/reward-circle.svg"
        alt="next-distribution"
        fill
        style={{ top: -50 }}
      />
      <h2 className="text-body-1 text-white-100/[72%] text-center mb-6 font-medium">
        Count Down to:
      </h2>
      <h3 className="text-[#97FCE4] text-center mb-8 font-semibold text-headline-5">
        Next Distribution
      </h3>

      <CountDown timeLeft={timeLeft} />

      <p className="text-body-1 text-white-100/[48%] text-center mb-8 font-medium">
        {timeLeft.days} Days, {timeLeft.hours} Hours and {timeLeft.minutes}{" "}
        Minutes Left...
      </p>

      <div className="w-full bg-[#132422] h-2 rounded-full overflow-hidden">
        <div className="w-[72%] h-full bg-[#7FFFD4]" />
      </div>

      <div className="mt-8 flex items-center justify-center">
        <div className="border border-white-100/10 text-body-1 text-white-100/[72%] font-medium px-4 py-3 rounded-full">
          72% Completed
        </div>
      </div>
    </div>
  );
}

function CountDown({
  timeLeft,
}: {
  timeLeft: { days: number; hours: number; minutes: number };
}) {
  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="flex justify-center items-center gap-2 mb-8">
      <div className="flex flex-col items-center">
        <div className="flex flex-row gap-2">
          {formatNumber(timeLeft.days)
            .toString()
            .split("")
            .map((digit, index) => (
              <AnimatedDigit
                key={index}
                digit={digit}
                className="bg-[#009DFF]/20! relative w-[40px] h-[80px] md:w-[50px] md:h-[90px] rounded-full flex items-center justify-center overflow-hidden p-0"
                isMinute={true}
              />
            ))}
        </div>
        <span className="text-[#7FFFD4] font-medium mt-4 text-body-3">
          DAYS
        </span>
      </div>

      <span className="text-[24px] text-white -mt-8 mx-1 font-light ">:</span>

      <div className="flex flex-col items-center">
        <div className="flex flex-row gap-2">
          {formatNumber(timeLeft.hours)
            .toString()
            .split("")
            .map((digit, index) => (
              <AnimatedDigit
                key={index}
                digit={digit}
                className="bg-[#009DFF]/20! relative w-[40px] h-[80px] md:w-[50px] md:h-[90px] rounded-full flex items-center justify-center overflow-hidden p-0"
                isMinute={true}
              />
            ))}
        </div>
        <span className="text-[#7FFFD4] font-medium mt-4 text-body-3">
          HOURS
        </span>
      </div>

      <span className="text-[24px] text-white -mt-8 mx-1 font-light">:</span>

      <div className="flex flex-col items-center">
        <div className="flex flex-row gap-2">
          {formatNumber(timeLeft.minutes)
            .toString()
            .split("")
            .map((digit, index) => (
              <AnimatedDigit
                key={index}
                digit={digit}
                className="bg-[#009DFF]/20! relative w-[40px] h-[80px] md:w-[50px] md:h-[90px] rounded-full flex items-center justify-center overflow-hidden p-0"
                isMinute={true}
              />
            ))}
        </div>
        <span className="text-[#7FFFD4] font-medium mt-4 text-body-3">
          MINUTES
        </span>
      </div>
    </div>
  );
}
