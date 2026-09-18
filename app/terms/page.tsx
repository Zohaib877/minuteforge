import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | MinuteForge",
  description:
    "Read the terms governing the use of MinuteForge timers, calculators, productivity tools, and other free online utilities.",
  keywords: [
    "MinuteForge terms",
    "terms of use",
    "online calculator disclaimer",
    "free tools terms",
  ],
  alternates: {
    canonical: "/terms",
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
        <span className="badge">Terms</span>

        <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 4rem)" }}>
          Terms of Use
        </h1>

        <p className="small">Last updated: September 2026</p>

        <p className="lead">
          These terms explain the conditions that apply when you use
          MinuteForge and its browser-based tools.
        </p>

        <section className="section">
          <h2>1. Acceptance of these terms</h2>

          <p>
            By accessing or using MinuteForge, you agree to these Terms of Use.
          </p>

          <p>
            If you do not agree with these terms, please discontinue use of the
            website.
          </p>
        </section>

        <section className="section">
          <h2>2. Purpose of MinuteForge</h2>

          <p>
            MinuteForge provides browser-based tools for productivity, time
            management, meetings, scheduling, calculations, and related
            purposes.
          </p>

          <p>
            The tools are provided primarily for general informational and
            productivity use.
          </p>
        </section>

        <section className="section">
          <h2>3. No professional advice</h2>

          <p>
            Information or calculations provided by MinuteForge should not be
            considered professional advice.
          </p>

          <p>This includes, but is not limited to:</p>

          <ul>
            <li>Financial advice</li>
            <li>Legal advice</li>
            <li>Medical advice</li>
            <li>Tax advice</li>
            <li>Employment advice</li>
            <li>Professional consulting advice</li>
          </ul>

          <p>
            Important decisions should be independently verified using
            appropriate professional resources.
          </p>
        </section>

        <section className="section">
          <h2>4. Accuracy of calculations</h2>

          <p>
            We aim to make MinuteForge tools useful and accurate.
          </p>

          <p>
            However, we do not guarantee that every calculation, conversion,
            timer result, or other output will always be completely accurate,
            current, or appropriate for every situation.
          </p>

          <p>
            You are responsible for verifying information when accuracy is
            important.
          </p>
        </section>

        <section className="section">
          <h2>5. Availability</h2>

          <p>
            MinuteForge may update, modify, replace, or remove tools and
            features at any time.
          </p>

          <p>
            We do not guarantee that the website or any individual tool will
            always be available without interruption.
          </p>
        </section>

        <section className="section">
          <h2>6. Affiliate relationships</h2>

          <p>
            MinuteForge may occasionally include affiliate links.
          </p>

          <p>
            If a visitor purchases a product or service through an affiliate
            link, MinuteForge may receive compensation without increasing the
            visitor's purchase price.
          </p>

          <p>
            Affiliate relationships will be disclosed where appropriate.
          </p>
        </section>

        <section className="section">
          <h2>7. External websites</h2>

          <p>
            Links to external websites are provided for convenience or
            reference.
          </p>

          <p>
            MinuteForge is not responsible for third-party products, services,
            pricing, policies, availability, or content.
          </p>
        </section>

        <section className="section">
          <h2>8. Acceptable use</h2>

          <p>When using MinuteForge, you agree not to:</p>

          <ul>
            <li>Attempt unauthorized access to website systems</li>
            <li>Intentionally disrupt or damage the service</li>
            <li>Use automated systems in a way that overloads the website</li>
            <li>Attempt to bypass website security measures</li>
            <li>
              Republish substantial portions of MinuteForge content without
              permission
            </li>
          </ul>
        </section>

        <section className="section">
          <h2>9. Limitation of liability</h2>

          <p>
            MinuteForge is provided on an "as is" and "as available" basis.
          </p>

          <p>
            To the maximum extent permitted by applicable law, MinuteForge and
            its owner will not be liable for losses or damages resulting from
            use of the website, reliance on calculations, website downtime, or
            third-party services.
          </p>
        </section>

        <section className="section">
          <h2>10. Changes to these terms</h2>

          <p>
            These Terms may be updated when MinuteForge changes or introduces
            new functionality.
          </p>

          <p>
            Continued use of the website following an update means you accept
            the revised Terms.
          </p>
        </section>

        <section className="section">
          <h2>11. Contact</h2>

          <p>
            For questions regarding these Terms, please visit our{" "}
            <Link href="/contact" style={{ color: "var(--accent)" }}>
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}