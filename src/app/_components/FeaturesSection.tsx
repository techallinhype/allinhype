import { cn } from "@/utils/cn";

import styles from "@/styles/style.module.css";
import GradientText from "@/Components/GradientText/GradientText";
import CandleIcon from "@/Components/Icons/CandleIcon";
import CutTweezersIcon from "@/Components/Icons/CutTweezersIcon";
import CardWalletIcon from "@/Components/Icons/CardWalletIcon";
import SettingIcon from "@/Components/Icons/SettingIcon";
import TelegramIcon from "@/Components/Icons/TelegramIcon";
import CopyIcon from "@/Components/Icons/CopyIcon";
import FadeInContainer from "@/Components/Animation/FadeInContainer";

const features = [
  {
    id: 1,
    title: "Spot & Perpetual Trading",
    description: "instant on-chain execution, leverage trading.",
    icon: <CandleIcon />,
  },
  {
    id: 2,
    title: "Sniping Tools",
    description: "liquidity migration & sniper bots for new tokens.",
    icon: <CutTweezersIcon />,
  },
  {
    id: 3,
    title: "Copy Trading",
    description: "follow and auto-copy top wallets in one click.",
    icon: <CopyIcon />,
  },
  {
    id: 4,
    title: "Portfolio Tracking",
    description: "live PnL, multi-wallet, and insights,",
    icon: <CardWalletIcon />,
  },
  {
    id: 5,
    title: "Automation",
    description: "build & deploy trading strategies without coding.",
    icon: <SettingIcon />,
  },
  {
    id: 6,
    title: "Telegram-Native UX",
    description: "trade on mobile, no dApp logins.",
    icon: <TelegramIcon />,
  },
];

export default function FeaturesSection() {
  return (
    <div id="features" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className={cn(styles.horizentalWrapper, "px-8 pt-12 pb-4")}>
            <FadeInContainer>
              <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
                Key
              </p>
              <GradientText
                as="span"
                className="text-[36px] md:text-[60px] font-semibold text-center"
              >
                Features
              </GradientText>
            </FadeInContainer>
            <div className={cn(styles.corner, styles.topLeft)} />
            <div className={cn(styles.corner, styles.topRight)} />
          </div>
        </div>
      </div>
      <div className={cn(styles.wrapper)}>
        <div
          className={cn(
            styles.innerWrapperNoDisplay,
            "flex flex-col md:flex-row not-md:border-b border-white-100/10"
          )}
        >
          {features.slice(0, 3).map((feature) => (
            <div
              key={feature.id}
              className="flex-[0.66] first:flex-1 last:flex-1 px-4 py-8 my-8 flex flex-col gap-4 last:border-0 first:border-0 not-md:border-y md:border-x border-white-100/10 group"
            >
              {feature.icon ? (
                <div className="flex items-center justify-center">
                  <div className="rounded-full border border-white-100/10 p-3 group-hover:scale-125 transition-all duration-300">
                    {feature.icon}
                  </div>
                </div>
              ) : null}
              <h3 className="font-semibold text-headline-7 text-center">
                {feature.title}
              </h3>
              <p className="text-white-100[72%]  text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className={cn(styles.wrapper)}>
        <div
          className={cn(
            styles.innerWrapperNoDisplay,
            "flex flex-col md:flex-row"
          )}
        >
          {features.slice(3, 6).map((feature) => (
            <div
              key={feature.id}
              className="flex-[0.66] first:flex-1 last:flex-1 px-4 py-8 my-8 flex flex-col gap-4 last:border-0 first:border-0 not-md:border-y md:border-x border-white-100/10 group"
            >
              {feature.icon ? (
                <div className="flex items-center justify-center">
                  <div className="rounded-full border border-white-100/10 p-3  group-hover:scale-125 transition-all duration-300">
                    {feature.icon}
                  </div>
                </div>
              ) : null}
              <h3 className="font-semibold text-headline-7 text-center">
                {feature.title}
              </h3>
              <p className="text-white-100[72%]  text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className={cn(styles.wrapper, "py-4 md:py-14")}></div>
    </div>
  );
}
