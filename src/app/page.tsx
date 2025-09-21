import FeaturesSection from "./_components/FeaturesSection";
import HeroSection from "./_components/HeroSection";
import HowItWorks from "./_components/HowItWorks";
import ForWho from "./_components/ForWho";
import RewardsSection from "./_components/RewardsSection";
import ScrollSlideSection from "./_components/ScrollSlideSection";
import CommunitySection from "./_components/CommunitySection";
// import Parnters from "./_components/Partners";
import SecurityDocs from "./_components/SecurityDoc";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <ForWho />
      <RewardsSection />
      <ScrollSlideSection />
      <CommunitySection />
      {/* <Parnters /> */}
      <SecurityDocs />
    </>
  );
}
