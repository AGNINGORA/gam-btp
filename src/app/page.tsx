import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import BentoServices from "@/components/BentoServices";
import AccordionActivities from "@/components/AccordionActivities";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import NewsCarousel from "@/components/NewsCarousel";
import Engagements from "@/components/Engagements";
import RecruitmentCTA from "@/components/RecruitmentCTA";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <BentoServices />
      <AccordionActivities />
      <BeforeAfterSlider />
      <NewsCarousel />
      <Engagements />
      <RecruitmentCTA />
      <ContactCTA />
    </>
  );
}
