import type { Metadata } from "next";
import GetStartedForm from "@/components/auth/GetStartedForm";

export const metadata: Metadata = {
  title: "Get Started — School Staff",
  description:
    "Create your School Staff account. Free for teachers, affordable for schools. Set up in under 5 minutes.",
};

export default function GetStartedPage() {
  return <GetStartedForm />;
}
