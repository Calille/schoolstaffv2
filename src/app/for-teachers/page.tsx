import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ForTeachersHero from "@/components/for-teachers/ForTeachersHero";
import SoundFamiliar from "@/components/for-teachers/SoundFamiliar";
import WhatChanges from "@/components/for-teachers/WhatChanges";
import TeacherTestimonials from "@/components/for-teachers/TeacherTestimonials";
import TeacherHowItWorks from "@/components/for-teachers/TeacherHowItWorks";
import InnerPageCTA from "@/components/InnerPageCTA";

export const metadata: Metadata = {
  title: "For Teachers — School Staff",
  description:
    "Your skills. Your schedule. Your worth. School Staff puts you back in control of your teaching career with real pay rates and direct bookings.",
};

export default function ForTeachersPage() {
  return (
    <>
      <Navigation />
      <main>
        <ForTeachersHero />
        <SoundFamiliar />
        <WhatChanges />
        <TeacherTestimonials />
        <TeacherHowItWorks />
        <InnerPageCTA
          headline="You didn't qualify to chase agencies. You qualified to teach."
          sub="Create your free profile and start getting booked this week."
          buttons={[
            {
              label: "Join School Staff →",
              href: "/get-started",
              variant: "solid",
              color: "var(--accent-emerald)",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
