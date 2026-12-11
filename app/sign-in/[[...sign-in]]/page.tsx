import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import AuthShell from "@/components/auth/AuthShell";
import { authFormAppearance } from "@/lib/clerk-appearance";
import { ROUTES } from "@/constants/navigation";

export const metadata: Metadata = { title: "Log in · Illumi" };

export default function SignInPage() {
  return (
    <AuthShell
      eyebrow="✦ Welcome back"
      title={
        <>
          Ready for your next <span className="hero-accent">lesson?</span>
        </>
      }
      subtitle="Log in to pick up where you left off with your learning companions."
    >
      <SignIn appearance={authFormAppearance} signUpUrl={ROUTES.signUp} />
    </AuthShell>
  );
}
