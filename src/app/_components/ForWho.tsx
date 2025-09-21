import GradientText from "@/Components/GradientText/GradientText";
import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";
import Card from "@/Components/Card/Card";
import EarthIcon from "@/Components/Icons/EarchIcon";
import Telegram2Icon from "@/Components/Icons/Telegram2Icon";
import Copy2Icon from "@/Components/Icons/Copy2Icon";
import BitcoinCardIcon from "@/Components/Icons/BitcoinCardIcon";
import FadeInContainer from "@/Components/Animation/FadeInContainer";

const forWho = [
  {
    title: "DeFi Trader",
    description: "Fast Execution, Sniper Access",
    icon: <EarthIcon />,
  },
  {
    title: "Telegram Trader",
    description: "Fast Execution, Sniper Access",
    icon: <Telegram2Icon />,
  },
  {
    title: "Copy-Trading Fan",
    description: "One-Click Exposure to pros",
    icon: <Copy2Icon />,
  },
  {
    title: "Power User",
    description: "Advanced Automation & Strategy Tools",
    icon: <BitcoinCardIcon />,
  },
];

export default function ForWho() {
  return (
    <div id="for-who" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className={cn(styles.horizentalWrapper, "px-8 pt-12 pb-4")}>
            <FadeInContainer>
              <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
                For
              </p>
              <GradientText
                as="span"
                className="text-[36px] md:text-[60px] font-semibold text-center"
              >
                Who?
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
        <div
          className={cn(
            styles.innerWrapperNoDisplay,
            "flex flex-col md:flex-row py-12 md:px-4 gap-4"
          )}
        >
          {forWho.map((item) => (
            <div
              key={item.title}
              className="border border-white-100/10 p-8 rounded-3xl flex-1 group"
            >
              <div className="flex items-center justify-center mb-4">
                <Card className="bg-[#00B88C]/15! rounded-full p-0 w-14 h-14 flex items-end justify-center group-hover:scale-125 transition-all duration-300">
                  {item.icon}
                </Card>
              </div>
              <h3 className="text-headline-7 font-semibold text-center mb-4">
                {item.title}
              </h3>
              <p className="text-white-100/[72%] font-medium text-body-1 text-center">
                {item.description}
              </p>
            </div>
          ))}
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
