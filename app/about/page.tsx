import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MinuteForge | Free Online Productivity Tools",
  description:
    "Learn about MinuteForge, a collection of free browser-based timers, focus tools, meeting calculators, and remote-work utilities.",
  keywords: [
    "MinuteForge",
    "free online tools",
    "productivity tools",
    "online timer",
    "focus tools",
    "meeting calculator",
    "remote work tools",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About MinuteForge",
    description:
      "Simple, fast, browser-based tools for focus, time management, meetings and remote work.",
    type: "website",
    url: "/about",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MinuteForge",
    url: "https://minuteforge.vercel.app",
    description:
      "Free browser-based timers, productivity tools, meeting calculators and remote-work utilities.",
    creator: {
      "@type": "Person",
      name: "Muhammad Zohaib",
    },
  };

  return (
    <main className="toolpage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <div className="container prose">
        <span className="badge">About MinuteForge</span>

        <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 4rem)" }}>
          Simple tools for better use of your time.
        </h1>

        <p className="lead">
          MinuteForge is a collection of free, browser-based tools built to help
          people focus, manage time, run meetings more efficiently, and work
          better across time zones.
        </p>

        <section className="section">
          <h2>Why MinuteForge exists</h2>

          <p>
            Many productivity tools have become unnecessarily complicated. They
            require accounts, dashboards, subscriptions, or several steps before
            you can do something simple.
          </p>

          <p>
            MinuteForge takes a different approach: open the tool, use it, and
            get back to what you were doing.
          </p>

          <p>
            The goal is to build tools that are useful within seconds, without
            unnecessary friction.
          </p>
        </section>

        <section className="section">
          <h2>What you can use here</h2>

          <ul>
            <li>Visual countdown timers</li>
            <li>Pomodoro focus timers</li>
            <li>Classroom timers</li>
            <li>Presentation timers</li>
            <li>Meeting cost calculators</li>
            <li>Time zone overlap tools</li>
          </ul>

          <p>
            More tools will be added when they solve a clear, practical problem.
            We do not want to create hundreds of pages simply for the sake of
            having more pages.
          </p>
        </section>

        <section className="section">
          <h2>Built by Muhammad Zohaib</h2>

          <p>
            MinuteForge is built and maintained by Muhammad Zohaib, a software
            developer with experience building production mobile and web
            applications.
          </p>

          <p>
            The project combines software development with a simple idea: useful
            online utilities should be fast, understandable, and easy to access.
          </p>
        </section>

        <section className="section">
          <h2>Privacy-first approach</h2>

          <p>Most MinuteForge tools run directly inside your browser.</p>

          <p>
            Timer values and calculator inputs are not intentionally stored on
            our servers unless a future feature clearly states otherwise.
          </p>

          <p>
            You can learn more on our{" "}
            <Link href="/privacy" style={{ color: "var(--accent)" }}>
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="section">
          <h2>Have an idea for a tool?</h2>

          <p>
            If you find a bug, have feedback, or want to suggest a useful tool,
            we would be happy to hear from you.
          </p>

          <p>
            Visit the{" "}
            <Link href="/contact" style={{ color: "var(--accent)" }}>
              Contact page
            </Link>{" "}
            to get in touch.
          </p>
        </section>
      </div>
    </main>
  );
}
