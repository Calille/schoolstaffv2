import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PricingTiers from "@/components/pricing/PricingTiers";
import FreeForTeachers from "@/components/pricing/FreeForTeachers";
import FAQ from "@/components/pricing/FAQ";
import InnerPageCTA from "@/components/InnerPageCTA";

export const metadata: Metadata = {
  title: "Pricing — School Staff",
  description:
    "Transparent pricing for education recruitment. No hidden fees, no surprise invoices. Free for teachers, affordable for schools.",
};

export default function PricingPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHero
          label="PRICING"
          headline="Transparent pricing. Because you deserve to know."
          sub="No hidden fees, no surprise invoices, no discuss rates later. Here's exactly what School Staff costs."
          subMaxWidth="600px"
        />
        <PricingTiers />
        <FreeForTeachers />
        <FAQ />
        <InnerPageCTA
          headline="Still have questions?"
          sub="Our team is happy to walk you through pricing and find the right plan for your school."
          buttons={[
            {
              label: "Book a demo",
              href: "#",
              variant: "solid",
              color: "var(--accent-primary)",
            },
            {
              label: "Contact us",
              href: "#",
              variant: "outline",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
