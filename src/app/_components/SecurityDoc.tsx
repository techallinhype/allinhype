import GradientText from "@/Components/GradientText/GradientText";
import { cn } from "@/utils/cn";
import styles from "@/styles/style.module.css";
import Button from "@/Components/Button/Button";
import FadeInContainer from "@/Components/Animation/FadeInContainer";

export default function SecurityDocs() {
  return (
    <div id="links" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper)}>
          <div className={cn(styles.horizentalWrapper, "px-8 pt-12 pb-4")}>
            <FadeInContainer>
              <p className="text-[28px] md:text-[48px] font-semibold text-center text-[#447F72]">
                Docs &
              </p>
              <GradientText
                as="span"
                className="text-[36px] md:text-[60px] font-semibold text-center"
              >
                Security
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
        <div className={cn(styles.innerWrapper, "py-8")}>
          <div className="flex flex-col items-center w-full gap-2 md:gap-4 px-2 md:px-4">
            <span className="font-semibold text-headline-6 md:text-headline-5 text-white-100/[72%]">
              Security first:
            </span>
            <p className="font-semibold text-headline-6 md:text-headline-5">
              100% on-chain operations
            </p>
            <div className="flex flex-row gap-4">
              <Button
                variant="outline"
                as="link"
                href="https://www.privy.io/wallets"
              >
                Multi-Wallet
              </Button>
              <Button
                variant="outline"
                as="link"
                href="https://www.privy.io/security"
              >
                Security Features{" "}
                <span className="md:hidden text-white-100/[72%]">
                  (2FA, Session Management)
                </span>
              </Button>
            </div>
            <div className="mt-4">
              <Button as="link" href="https://aih.gitbook.io/docs">
                Whitepaper
              </Button>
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
