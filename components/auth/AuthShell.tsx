import type { ReactNode } from "react";
import Image from "next/image";
import { subjectsColors } from "@/constants";

type AuthShellProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  children: ReactNode;
};

const perks = [
  { icon: "maths", text: "Voice tutors for 6+ subjects" },
  { icon: "language", text: "Learn at your pace, 24/7" },
  { icon: "coding", text: "Track your progress in My Journey" },
] as const;

/**
 * Shared two-panel layout for /sign-in and /sign-up.
 * Desktop: brand panel left, form right. Mobile: compact header over the form.
 */
const AuthShell = ({ eyebrow, title, subtitle, children }: AuthShellProps) => {
  return (
    <main className="auth-main">
      <div className="auth-shell">
        <aside className="auth-brand">
          <div className="flex flex-col gap-4">
            <span className="hero-eyebrow">{eyebrow}</span>
            <h1 className="auth-title">{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>
          </div>

          <ul className="auth-perks">
            {perks.map(({ icon, text }) => (
              <li key={icon} className="auth-perk">
                <span
                  className="auth-perk-icon"
                  style={{ backgroundColor: subjectsColors[icon] }}
                >
                  <Image src={`/icons/${icon}.svg`} alt="" width={18} height={18} />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <p className="hw auth-doodle" aria-hidden="true">
            a² + b² = c²
          </p>
        </aside>

        <section className="auth-form">{children}</section>
      </div>
    </main>
  );
};

export default AuthShell;
