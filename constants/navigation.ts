// Single source of truth for app routes and navigation menus.
// Keep every hard-coded path here so links, middleware and Clerk stay in sync.

export const ROUTES = {
  home: "/",
  signIn: "/sign-in",
  signUp: "/sign-up",
  companions: "/companions",
  newCompanion: "/companions/new",
  myJourney: "/my-journey",
  pricing: "/subscription",
} as const;

// Routes that require an authenticated user (enforced in middleware.ts).
// Hiding links in the UI is only cosmetic — this list is the real guard.
export const PROTECTED_ROUTE_PATTERNS = [
  `${ROUTES.companions}(.*)`,
  `${ROUTES.myJourney}(.*)`,
];

export type NavItem = {
  label: string;
  href: string;
};

// Visitors: sell the product — how it works, what you can learn, what it costs.
export const guestNavItems: NavItem[] = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Subjects", href: "/#subjects" },
  { label: "Pricing", href: ROUTES.pricing },
];

// Signed-in learners: get straight to the app.
export const memberNavItems: NavItem[] = [
  { label: "Companions", href: ROUTES.companions },
  { label: "My Journey", href: ROUTES.myJourney },
  { label: "Pricing", href: ROUTES.pricing },
];
