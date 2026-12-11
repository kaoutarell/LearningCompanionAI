"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/constants/navigation";

type NavItemsProps = {
  items: NavItem[];
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

// In-page anchors ("/#subjects") never count as the active page.
const isActiveLink = (href: string, pathname: string) => {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
};

const NavItems = ({
  items,
  className = "nav-items",
  linkClassName = "nav-link",
  onNavigate,
}: NavItemsProps) => {
  const pathname = usePathname();

  return (
    <div className={className}>
      {items.map(({ label, href }) => {
        const isActive = isActiveLink(href, pathname);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(linkClassName, isActive && "active")}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
};

export default NavItems;
