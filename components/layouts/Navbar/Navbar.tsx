import Link from "next/link";
import Image from "next/image";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import NavItems from "./NavItems";
import MobileMenu from "./MobileMenu";
import {
  ROUTES,
  guestNavItems,
  memberNavItems,
} from "@/constants/navigation";

const Navbar = () => {
  return (
    <nav className="navbar" aria-label="Main">
      <div className="nav-pill">
        <Link
          href={ROUTES.home}
          className="flex items-center cursor-pointer shrink-0"
          aria-label="Illumi home"
        >
          <Image
            src="/images/illuma_no_bg.png"
            alt="Illumi logo"
            width={80}
            height={80}
            className="h-14 w-auto -my-1 max-sm:h-10"
            priority
          />
        </Link>

        {/* Visitors: discover the product */}
        <SignedOut>
          <NavItems items={guestNavItems} />
          <div className="nav-actions">
            <Link href={ROUTES.signIn} className="nav-ghost max-lg:hidden">
              Log in
            </Link>
            <Link href={ROUTES.signUp} className="nav-cta max-lg:hidden">
              Get started
            </Link>
            <MobileMenu items={guestNavItems} showAuthActions />
          </div>
        </SignedOut>

        {/* Learners: jump into the app */}
        <SignedIn>
          <NavItems items={memberNavItems} />
          <div className="nav-actions">
            <UserButton />
            <MobileMenu items={memberNavItems} />
          </div>
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
