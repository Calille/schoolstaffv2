import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ForSchoolsHero from "@/components/for-schools/ForSchoolsHero";
import TheProblem from "@/components/for-schools/TheProblem";
import HowItWorks from "@/components/for-schools/HowItWorks";
import SchoolTestimonials from "@/components/for-schools/SchoolTestimonials";
import PricingTeaser from "@/components/for-schools/PricingTeaser";
import InnerPageCTA from "@/components/InnerPageCTA";

export const metadata: Metadata = {
  title: "For Schools — School Staff",
  description:
    "Stop scrambling for cover. School Staff gives you instant access to vetted, qualified teachers and support staff — without the agency runaround.",
};

export default function ForSchoolsPage() {
  return (
    <>
      <Navigation />
      <main>
        <ForSchoolsHero />
        <TheProblem />
        <HowItWorks />
        <SchoolTestimonials />
        <PricingTeaser />
        <InnerPageCTA
          headline="Your school deserves better than crossed fingers and agency roulette."
          sub="Create your free account in under 5 minutes."
          buttons={[
            {
              label: "Get started →",
              href: "/get-started",
              variant: "solid",
              color: "var(--accent-primary)",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
