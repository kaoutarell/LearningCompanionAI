import type { ComponentProps } from "react";
import type { ClerkProvider, SignIn } from "@clerk/nextjs";

type ProviderAppearance = ComponentProps<typeof ClerkProvider>["appearance"];
type AuthFormAppearance = ComponentProps<typeof SignIn>["appearance"];

// Brand tokens mirrored from app/globals.css (Clerk needs literal values).
const brand = {
  ink: "#1e1b4b", // indigo-950 — primary CTA colour across the app
  text: "#171717", // neutral-900
  muted: "#737373", // neutral-500
  border: "rgba(0, 0, 0, 0.12)",
  ring: "#e5d0ff", // --pastel-purple
  danger: "#e5484d",
};

/**
 * Global Clerk theme — applied once on <ClerkProvider> so every Clerk widget
 * (UserButton, PricingTable, SignIn, SignUp…) matches the Illumi look.
 */
export const clerkAppearance: ProviderAppearance = {
  variables: {
    colorPrimary: brand.ink,
    colorForeground: brand.text,
    colorMutedForeground: brand.muted,
    colorBackground: "#ffffff",
    colorInput: "#ffffff",
    colorInputForeground: brand.text,
    colorBorder: brand.border,
    colorRing: brand.ring,
    colorDanger: brand.danger,
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
    borderRadius: "0.875rem",
  },
};

/**
 * Extra options for the embedded <SignIn/> and <SignUp/> forms. Fine-grained
 * element styling lives in globals.css under `.auth-form` (see "Auth pages").
 */
export const authFormAppearance: AuthFormAppearance = {
  layout: {
    logoPlacement: "none", // AuthShell already shows the Illumi brand
    socialButtonsVariant: "blockButton",
    socialButtonsPlacement: "top",
  },
};
