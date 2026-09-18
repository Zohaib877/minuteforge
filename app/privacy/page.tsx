import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | MinuteForge",
  description:
    "Read the MinuteForge privacy policy, including information about browser-based tools, cookies, analytics, advertising, and affiliate links.",
  keywords: [
    "MinuteForge privacy policy",
    "privacy policy",
    "online tools privacy",
    "cookie policy",
  ],
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return (
    <main className="toolpage">
      <div className="container prose">
        <span className="badge">Privacy</span>

        <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 4rem)" }}>
          Privacy Policy
        </h1>

        <p className="small">Last updated: September 2026</p>

        <p className="lead">
          MinuteForge is designed to provide useful browser-based tools while
          collecting as little information as reasonably necessary.
        </p>

        <section className="section">
          <h2>1. Information you enter into our tools</h2>

          <p>
            Most MinuteForge tools operate directly inside your web browser.
          </p>

          <p>
            Values entered into timers, calculators, and similar utilities are
            not intentionally transmitted to or stored on our servers unless a
            feature specifically states otherwise.
          </p>
        </section>

        <section className="section">
          <h2>2. Information that may be collected automatically</h2>

          <p>
            We may use analytics services in the future to better understand
            how visitors use MinuteForge.
          </p>

          <p>Information collected may include:</p>

          <ul>
            <li>Browser type</li>
            <li>Device type</li>
            <li>Pages visited</li>
            <li>General geographic region</li>
            <li>Referral source</li>
            <li>Interaction and usage information</li>
          </ul>

          <p>
            This information may be used to improve site performance, usability,
            and the tools we provide.
          </p>
        </section>

        <section className="section">
          <h2>3. Cookies</h2>

          <p>
            MinuteForge may use cookies or similar technologies in the future
            for analytics, advertising, affiliate tracking, and website
            functionality.
          </p>

          <p>
            Where legally required, visitors may be provided with appropriate
            cookie controls or consent options.
          </p>
        </section>

        <section className="section">
          <h2>4. Advertising</h2>

          <p>
            MinuteForge may display advertising through third-party advertising
            providers in the future.
          </p>

          <p>
            Advertising providers may use cookies or similar technologies to
            display ads, measure performance, and prevent fraud.
          </p>

          <p>
            If Google AdSense or another advertising provider is implemented,
            this Privacy Policy will be updated where necessary to reflect the
            services being used.
          </p>
        </section>

        <section className="section">
          <h2>5. Affiliate links</h2>

          <p>
            Some content on MinuteForge may contain affiliate links.
          </p>

          <p>
            If you purchase a product or service through one of these links,
            MinuteForge may receive a commission at no additional cost to you.
          </p>

          <p>
            We aim to disclose affiliate relationships clearly and avoid
            misleading recommendations.
          </p>
        </section>

        <section className="section">
          <h2>6. Third-party websites</h2>

          <p>
            MinuteForge may link to websites or services operated by third
            parties.
          </p>

          <p>
            We are not responsible for the privacy, security, policies, or
            content of external websites.
          </p>

          <p>
            We recommend reviewing the privacy policies of third-party services
            before providing personal information.
          </p>
        </section>

        <section className="section">
          <h2>7. Data security</h2>

          <p>
            We take reasonable measures to maintain the security of MinuteForge.
          </p>

          <p>
            However, no website, internet connection, or electronic storage
            system can be guaranteed to be completely secure.
          </p>
        </section>

        <section className="section">
          <h2>8. Changes to this policy</h2>

          <p>
            This Privacy Policy may be updated when MinuteForge introduces new
            functionality, analytics, advertising, or third-party services.
          </p>

          <p>The most recent version will be available on this page.</p>
        </section>

        <section className="section">
          <h2>9. Contact</h2>

          <p>
            Questions regarding this Privacy Policy can be sent through our{" "}
            <Link href="/contact" style={{ color: "var(--accent)" }}>
              Contact page
            </Link>
            .
          </p>

          <p>
            Email: <strong>minuteforgetools@gmail.com</strong>
          </p>
        </section>
      </div>
    </main>
  );
}