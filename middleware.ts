// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { PROTECTED_ROUTE_PATTERNS, ROUTES } from "@/constants/navigation";

const isProtectedRoute = createRouteMatcher(PROTECTED_ROUTE_PATTERNS);

// Server-side guard: visitors hitting a member-only URL directly are sent to
// sign-in, regardless of what the navbar shows.
export default clerkMiddleware(
  async (auth, req) => {
    if (isProtectedRoute(req)) await auth.protect();
  },
  { signInUrl: ROUTES.signIn, signUpUrl: ROUTES.signUp },
);

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
