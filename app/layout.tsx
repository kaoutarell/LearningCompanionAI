import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar/Navbar";
import Footer from "@/components/layouts/Footer/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";
import { ROUTES } from "@/constants/navigation";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Illuma",
  description: "Real-time AI Teaching Platform",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} antialiased`}>
        <ClerkProvider
          appearance={clerkAppearance}
          signInUrl={ROUTES.signIn}
          signUpUrl={ROUTES.signUp}
        >
          <Navbar />
          {/* Grows to fill the viewport so the footer always sits at the
              bottom, whatever (or however little) the page renders. */}
          <div className="page-content">{children}</div>
          <Footer />
        </ClerkProvider>
      </body>
    </html>
  );
}
