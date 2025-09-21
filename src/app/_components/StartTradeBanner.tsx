"use client";

import toast from "react-hot-toast";

import Button from "@/Components/Button/Button";
import GradientText from "@/Components/GradientText/GradientText";
import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";

export default function StartTradeBanner() {
  return (
    <div id="start-trade" className="py-20 w-full">
      <div className={cn(styles.innerWrapper, "mx-auto px-4 md:px-10")}>
        <div className="bg-[#97FCE4]/5 backdrop-blur-3xl flex flex-col justify-center items-center rounded-[32px] pt-32 pb-12 md:py-12 px-4 md:px-8 w-full relative overflow-hidden">
          <img
            src="/flash.svg"
            className="hidden md:block absolute -top-20 md:-right-25 hover:rotate-6 hover:animate-pulse transition-all duration-300"
          />
          <img
            src="/flash.svg"
            className="hidden md:block absolute -bottom-25 -left-20 hover:-rotate-6 hover:animate-pulse transition-all duration-300"
          />
          <img
            src="/flash.svg"
            className="block md:hidden absolute -top-35 left-1/2 -translate-x-1/2 -scale-50"
          />
          <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
            Start Trading With
          </p>
          <GradientText
            as="span"
            className="text-[36px] md:text-[60px] font-semibold text-center"
          >
            All In Hype
          </GradientText>
          <div className="mt-4 flex flex-row gap-4">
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
        </div>
      </div>
    </div>
  );
}
