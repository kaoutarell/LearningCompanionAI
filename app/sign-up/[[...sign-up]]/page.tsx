import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import AuthShell from "@/components/auth/AuthShell";
import { authFormAppearance } from "@/lib/clerk-appearance";
import { ROUTES } from "@/constants/navigation";

export const metadata: Metadata = { title: "Get started · Illumi" };

export default function SignUpPage() {
  return (
    <AuthShell
      eyebrow="✦ Free to start"
      title={
        <>
          Meet your new <span className="hero-accent">study buddy.</span>
        </>
      }
      subtitle="Create your account in seconds — no credit card needed."
    >
      <SignUp appearance={authFormAppearance} signInUrl={ROUTES.signIn} />
    </AuthShell>
  );
}
