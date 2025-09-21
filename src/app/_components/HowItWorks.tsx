import GradientText from "@/Components/GradientText/GradientText";
import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";
import Card from "@/Components/Card/Card";
import CardWallet2Icon from "@/Components/Icons/CardWallet2Icon";
import TradeBtcIcon from "@/Components/Icons/TradeBtcIcon";
import CoinSwapIcon from "@/Components/Icons/CoinSwapIcon";
import { GiftIcon } from "lucide-react";
import FadeInContainer from "@/Components/Animation/FadeInContainer";

const howItWorks = [
  {
    step: 1,
    title: "Connect or Create a Wallet.",
    icon: <CardWallet2Icon />,
  },
  {
    step: 2,
    title: "Choose Trading Mode.",
    description: "(Spot, Perpetual, Copy, Automating)",
    icon: <TradeBtcIcon />,
  },
  {
    step: 3,
    title: "Execute or Auto-trade.",
    icon: <CoinSwapIcon />,
  },
  {
    step: 4,
    title: "Track Portfolio, Earn Rewards.",
    icon: <GiftIcon />,
  },
];

export default function HowItWorks() {
  return (
    <div id="how-it-works" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className={cn(styles.horizentalWrapper, "px-8 pt-12 pb-4")}>
            <FadeInContainer>
              <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
                How
              </p>
              <GradientText
                as="span"
                className="text-[36px] md:text-[60px] font-semibold text-center"
              >
                It Works?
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
        <div className={cn(styles.innerWrapper, "py-4")}>
          <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="first:not-md:pl-4 last:not-md:pr-4 w-full flex flex-col gap-4 last:border-b-0 not-md:border-b border-white-100/10 p-4 group"
              >
                <div className="flex items-center justify-center">
                  <Card className="bg-[#FFFFFF14] p-0 w-14 h-14 rounded-4xl flex items-end justify-center group-last:items-center group-hover:scale-125 transition-all duration-300">
                    {item.icon}
                  </Card>
                </div>
                <div>
                  <h3 className="text-center font-semibold text-headline-7 mb-1">
                    <span>{item.step}.</span> {item.title}
                  </h3>
                  <p className="text-sm text-semibold text-center text-white-100/[72%]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className={cn(styles.corner, styles.topLeft)} />
          <div className={cn(styles.corner, styles.topRight)} />
          <div className={cn(styles.corner, styles.bottomLeft)} />
          <div className={cn(styles.corner, styles.bottomRight)} />
        </div>
      </div>
      <div className={cn(styles.wrapper, "py-4 md:py-14")}></div>
    </div>
  );
}
