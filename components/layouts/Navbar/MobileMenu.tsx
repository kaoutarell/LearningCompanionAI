"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import NavItems from "./NavItems";
import { ROUTES, type NavItem } from "@/constants/navigation";

type MobileMenuProps = {
  items: NavItem[];
  showAuthActions?: boolean;
};

const MobileMenu = ({ items, showAuthActions = false }: MobileMenuProps) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const close = () => setOpen(false);

  // Close whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div id={panelId} className="mobile-menu-panel">
          <NavItems
            items={items}
            className="flex flex-col gap-1"
            linkClassName="mobile-menu-link"
            onNavigate={close}
          />

          {showAuthActions && (
            <div className="mobile-menu-actions">
              <Link href={ROUTES.signIn} className="nav-ghost" onClick={close}>
                Log in
              </Link>
              <Link href={ROUTES.signUp} className="nav-cta" onClick={close}>
                Get started free
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
