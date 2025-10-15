"use client"
import FAQ from "./_components/FAQ";
import HeroSection from "./_components/HeroSection";
import HowItWorks from "./_components/HowItWorks";
import VideoSection from "./_components/VideoSection";
import WorkingWithBest from "./_components/WorkingWithBest";

const AboutUsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      <HeroSection />
      <HowItWorks />
      <VideoSection />
      <FAQ />
      <WorkingWithBest />

    </div>
  );
};

export default AboutUsPage;