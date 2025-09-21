"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import { cn } from "@/utils/cn";
// import TrustedUsers from "./TrustedUsers";
import GradientText from "@/Components/GradientText/GradientText";
import Button from "@/Components/Button/Button";
import styles from "@/styles/style.module.css";
import StaggerText from "@/Components/Animation/StaggerText";
import SlideUpContainer from "@/Components/Animation/SlideUpContainer";
// import FadeInContainer from "@/Components/Animation/FadeInContainer";

export default function HeroSection() {
  const [enableGradient, setEnableGradient] = useState(false);
  return (
    <div id="home" className={cn("w-full relative", styles.circle)}>
      {/* <div className={cn(styles.wrapper, styles.hideLine)}>
        <div
          className={cn(
            styles.innerWrapper,
            styles.smallHeadingWrapper,
            styles.hideLine
          )}
        >
          <FadeInContainer>
            <TrustedUsers />
          </FadeInContainer>
          <div className={cn(styles.corner, styles.topLeft)} />
          <div className={cn(styles.corner, styles.topRight)} />
          <div className={cn(styles.corner, styles.bottomLeft)} />
          <div className={cn(styles.corner, styles.bottomRight)} />
        </div>
      </div> */}
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper, "py-5")}>
          <p className="text-[24px] md:text-[60px] font-semibold text-center text-[#447F72]">
            <StaggerText text="An Integrated Terminal for" />
          </p>
          <GradientText
            as="span"
            className="text-[34px] md:text-[96px] font-semibold text-center"
            enableGradient={enableGradient}
          >
            <StaggerText
              text="Digital Asset Trading"
              onCompleteAnimation={() => setEnableGradient(true)}
            />
          </GradientText>
          <div className={cn(styles.corner, styles.bottomLeft)} />
          <div className={cn(styles.corner, styles.bottomRight)} />
        </div>
      </div>
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper, "py-10")}>
          <SlideUpContainer className="flex flex-col gap-8">
            <p className="text-body-1 md:text-headline-8 text-center font-medium">
              <span className="text-white-100/[72%]">Trade</span> spot &
              perpetuals, automate{" "}
              <span className="text-white-100/[72%]">
                strategies, copy pros,{" "}
              </span>{" "}
              all in one bot
            </p>
            <div className="flex flex-row justify-center gap-4">
              <Button
                onClick={() => toast.success("Coming Soon", { icon: null })}
              >
                Launch App
              </Button>
              <Button
                as="link"
                href="https://t.me/allinhypebot"
                variant="secondary"
              >
                Launch Telegram Bot!
              </Button>
            </div>
          </SlideUpContainer>
          <div className={cn(styles.corner, styles.bottomLeft)} />
          <div className={cn(styles.corner, styles.bottomRight)} />
        </div>
      </div>
      <div className={cn(styles.wrapper, "pt-8")}>
        <SlideUpContainer>
          <div className="block md:hidden">
            <Image
              src="/hero-mobile-2x.png"
              alt="hero"
              width={900}
              height={200}
            />
          </div>
          <div className="hidden md:block">
            <Image src="/hero.png" alt="hero" width={1280} height={400} />
          </div>
        </SlideUpContainer>
      </div>
      <div className={cn(styles.wrapper, "py-4 md:py-14")}></div>
    </div>
  );
}
