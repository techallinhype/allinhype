import { cn } from "@/utils/cn";
import Marquee from "react-fast-marquee";
import styles from "@/styles/style.module.css";
// import TrustedUsers from "./TrustedUsers";
import Image from "next/image";

export default function Parnters() {
  return (
    <div id="partners" className="w-full">
      <div className={cn(styles.wrapper)}>
        <div className={cn(styles.innerWrapper, "pt-20 pb-8 overflow-hidden")}>
          <div className="flex flex-col gap-4">
            <div className="flex w-full overflow-hidden">
              <Marquee
                gradient={false}
                speed={50}
                pauseOnHover={true}
                autoFill
                direction="left"
              >
                <div className="flex items-center gap-20 mx-10 py-10">
                  <Image
                    src="/Meta.svg"
                    alt="Visa"
                    width={100}
                    height={100}
                    className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-125 transition-all duration-300"
                  />
                  <Image
                    src="/Porsche.svg"
                    alt="Amazon"
                    width={100}
                    height={100}
                    className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-125 transition-all duration-300"
                  />
                  <Image
                    src="/Shell.svg"
                    alt="Apple"
                    width={100}
                    height={100}
                    className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-125 transition-all duration-300"
                  />
                </div>
              </Marquee>
            </div>
            <div className="flex w-full overflow-hidden">
              <Marquee
                gradient={false}
                speed={50}
                delay={3}
                pauseOnHover={true}
                direction="left"
                autoFill
              >
                <div className="flex items-center gap-20 mx-10 py-10">
                  <Image
                    src="/Meta.svg"
                    alt="Meta"
                    width={100}
                    height={100}
                    className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-125 transition-all duration-300"
                  />
                  <Image
                    src="/Amazon.svg"
                    alt="Amazon"
                    width={100}
                    height={100}
                    className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-125 transition-all duration-300"
                  />
                  <Image
                    src="/Apple.svg"
                    alt="Apple"
                    width={100}
                    height={100}
                    className="grayscale hover:grayscale-0 transition-all duration-300 hover:scale-125 transition-all duration-300"
                  />
                </div>
              </Marquee>
            </div>
          </div>

          {/* <div className="flex justify-center mt-10">
            <TrustedUsers />
          </div> */}
        </div>
      </div>
      <div className={cn(styles.wrapper, "py-4 md:py-14")}></div>
    </div>
  );
}
