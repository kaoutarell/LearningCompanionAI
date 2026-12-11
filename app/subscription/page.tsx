import type { Metadata } from "next";
import { PricingTable } from "@clerk/nextjs";

export const metadata: Metadata = { title: "Pricing · Illumi" };

const Subscription = () => {
  return (
    <main className="pricing-main">
      <header className="pricing-header">
        <span className="hero-eyebrow">✦ Plans &amp; pricing</span>
        <h1 className="cta-heading">
          Invest in your <span className="hero-accent">learning</span>
        </h1>
        <p className="cta-tagline">
          Start free and upgrade whenever you need more companions and longer
          sessions.
        </p>
      </header>

      <section className="pricing-table" aria-label="Subscription plans">
        <PricingTable />
      </section>

      <p className="pricing-note">Cancel anytime. Secure payments by Stripe.</p>
    </main>
  );
};

export default Subscription;
