import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import DualAudience from "@/components/DualAudience";
import PlatformFeatures from "@/components/PlatformFeatures";
import ByTheNumbers from "@/components/ByTheNumbers";
import Testimonial from "@/components/Testimonial";
import GetStarted from "@/components/GetStarted";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <SocialProof />
        <DualAudience />
        <PlatformFeatures />
        <ByTheNumbers />
        <Testimonial />
        <GetStarted />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
