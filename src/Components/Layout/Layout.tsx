import { cn } from "@/utils/cn";
import styles from "../../styles/style.module.css";
import Header from "./Header";
import Footer from "./Footer";
import StartTradeBanner from "@/app/_components/StartTradeBanner";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.borderWrapper} />
        <div className={styles.innerBorderWrapper} />
        <div className={cn(styles.wrapper, styles.logoWrapper)}>
          <Header />
        </div>
        {children}
        {/* <div className={cn(styles.footerWrapper)}> */}
        {/* </div> */}
      </div>
      <StartTradeBanner />
      <Footer />
    </>
  );
}
