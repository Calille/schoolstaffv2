import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SchoolFeatures from "@/components/platform/SchoolFeatures";
import TeacherFeatures from "@/components/platform/TeacherFeatures";
import UnderTheHood from "@/components/platform/UnderTheHood";
import PlatformCTAStrip from "@/components/platform/PlatformCTAStrip";

export const metadata: Metadata = {
  title: "Platform — School Staff",
  description:
    "Explore the School Staff platform. Smart matching, live availability, compliance tracking, and a complete job board — built from the ground up for education recruitment.",
};

export default function PlatformPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHero
          label="THE PLATFORM"
          headline="Built from the ground up for education recruitment."
          sub="School Staff isn't a generic hiring tool with an education skin. Every feature, every workflow, every detail has been designed for how schools and teachers actually work."
          subMaxWidth="620px"
        />
        <SchoolFeatures />
        <TeacherFeatures />
        <UnderTheHood />
        <PlatformCTAStrip />
      </main>
      <Footer />
    </>
  );
}
