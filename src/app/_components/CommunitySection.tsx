import Link from "next/link";

import GradientText from "@/Components/GradientText/GradientText";
import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";
// import Telegram2Icon from "@/Components/Icons/Telegram2Icon";
import XIcon from "@/Components/Icons/XIcon";
// import DiscordIcon from "@/Components/Icons/DiscordIcon";
import Card from "@/Components/Card/Card";
import RightUpIcon from "@/Components/Icons/RightUpLineIcon";
import FadeInContainer from "@/Components/Animation/FadeInContainer";

const socials = [
  // {
  //   title: "Join Us:",
  //   name: "Telegram",
  //   icon: <Telegram2Icon />,
  //   href: "https://t.me/all_in_hype_bot",
  // },
  {
    title: "Join Us:",
    name: "X.com",
    icon: <XIcon />,
    href: "https://x.com/allinhype",
  },
  // {
  //   title: "Join Us:",
  //   name: "Discord",
  //   icon: <DiscordIcon />,
  //   href: "#",
  // },
];

export default function CommunitySection() {
  return (
    <div id="socials" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className={cn(styles.horizentalWrapper, "px-8 pt-12 pb-4")}>
            <FadeInContainer>
              <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
                Community &
              </p>
              <GradientText
                as="span"
                className="text-[36px] md:text-[60px] font-semibold text-center"
              >
                Social Proof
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
          <div className="flex flex-col md:flex-row w-full gap-4 md:gap-8 md:px-4">
            {socials.map((social) => (
              <div
                key={social.name}
                className="flex-1 flex gap-4 items-center bg-[#97FCE4]/5 backdrop-blur-3xl rounded-[32px] p-8 relative overflow-hidden group"
              >
                <Card className="rounded-full p-0 w-14 h-14 flex items-end justify-center bg-[#00B88C]/15! group-hover:scale-125 transition-all duration-300">
                  <Link href={social.href}>{social.icon}</Link>
                </Card>
                <div className="flex flex-col gap-2">
                  <Link href={social.href} className="text-body-1 font-medium">
                    {social.title}
                  </Link>
                  <Link
                    href={social.href}
                    className="font-semibold text-headline-7 flex items-center gap-2"
                  >
                    {social.name}{" "}
                    <span className="group-hover:animate-bounce transition-all duration-300">
                      <RightUpIcon />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className={cn(styles.corner, styles.topLeft)} />
          <div className={cn(styles.corner, styles.topRight)} />
        </div>
      </div>
      <div className={cn(styles.wrapper, "py-4 md:py-14")}></div>
    </div>
  );
}
