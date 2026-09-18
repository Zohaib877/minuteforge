import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact MinuteForge | Feedback, Bugs & Suggestions",
  description:
    "Contact MinuteForge to report bugs, suggest new tools, share feedback, or discuss business and partnership inquiries.",
  keywords: [
    "contact MinuteForge",
    "MinuteForge support",
    "report bug",
    "suggest online tool",
  ],
  alternates: {
    canonical: "/contact",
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
        <span className="badge">Contact</span>

        <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 4rem)" }}>
          Get in touch
        </h1>

        <p className="lead">
          Found a bug, have an idea for a useful tool, or want to share
          feedback? We'd like to hear from you.
        </p>

        <section className="section">
          <h2>What you can contact us about</h2>

          <ul>
            <li>Bug reports</li>
            <li>Feature requests</li>
            <li>New tool suggestions</li>
            <li>General feedback</li>
            <li>Business inquiries</li>
            <li>Partnership opportunities</li>
            <li>Advertising inquiries</li>
            <li>Affiliate-related questions</li>
            <li>Privacy questions</li>
          </ul>
        </section>

        <section className="section">
          <div className="card">
            <h2>Email MinuteForge</h2>

            <p className="muted">
              The easiest way to contact us is by email.
            </p>

            <p
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
              }}
            >
              <a
                href="mailto:minuteforgetools@gmail.com"
                style={{ color: "var(--accent)" }}
              >
                minuteforgetools@gmail.com
              </a>
            </p>

            <p className="small">
              We aim to respond to genuine inquiries as soon as reasonably
              possible.
            </p>
          </div>
        </section>

        <section className="section">
          <h2>Reporting a bug?</h2>

          <p>
            To help us investigate quickly, please include:
          </p>

          <ul>
            <li>The tool or page you were using</li>
            <li>What you expected to happen</li>
            <li>What actually happened</li>
            <li>Your browser and device type</li>
            <li>A screenshot if it helps explain the issue</li>
          </ul>
        </section>

        <section className="section">
          <h2>Security reminder</h2>

          <p>
            Please do not send passwords, payment card information, private API
            keys, authentication tokens, or other sensitive information through
            email.
          </p>
        </section>

        <section className="section">
          <h2>Privacy questions</h2>

          <p>
            You can review how MinuteForge handles privacy and future analytics
            or advertising services in our{" "}
            <Link href="/privacy" style={{ color: "var(--accent)" }}>
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}