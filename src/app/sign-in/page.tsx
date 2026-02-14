import type { Metadata } from "next";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign In — School Staff",
  description: "Sign in to your School Staff account.",
};

export default function SignInPage() {
  return <SignInForm />;
}
