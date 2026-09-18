import type { Metadata } from "next";
import Link from "next/link";
import MeetingCost from "@/components/MeetingCost";

export const metadata: Metadata = {
  title: "Meeting Cost Calculator — Calculate the Real Cost",
  description:
    "Free meeting cost calculator for team size, hourly cost, meeting duration, recurring frequency, monthly cost, and yearly meeting cost.",
  keywords: [
    "meeting cost calculator",
    "cost of meetings",
    "meeting cost",
    "employee meeting cost",
    "recurring meeting cost",
    "meeting cost per year",
  ],
  alternates: {
    canonical: "/meeting-cost-calculator",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return (
    <main className="toolpage">
      <div className="container">
        <span className="badge">Teams · Managers · Remote Work</span>

        <h1 style={{ fontSize: "clamp(2.4rem,7vw,4rem)" }}>
          Meeting Cost Calculator
        </h1>

        <p className="lead">
          Estimate what a meeting costs once — and what a recurring meeting
          costs over a month or year.
        </p>

        <div className="toolbox">
          <MeetingCost />
        </div>

        <div className="adslot">
          Ad slot placeholder — enable only after AdSense approval.
        </div>

        <section className="section prose">
          <h2>What does a meeting really cost?</h2>

          <p>
            A meeting may look free on the calendar, but every person attending
            is spending paid working time.
          </p>

          <p>
            This calculator uses team size, average hourly employment cost,
            meeting duration, and frequency to estimate the real cost of a
            meeting.
          </p>

          <p>
            For recurring meetings, even a small weekly cost can become a
            significant yearly expense.
          </p>

          <p>
            Want to understand the calculation in more detail?{" "}
            <Link
              href="/blog/recurring-meeting-cost"
              style={{ color: "var(--accent)", fontWeight: 700 }}
            >
              Read our guide to the real cost of recurring meetings
            </Link>
            .
          </p>
        </section>

        <section className="section prose">
          <h2>How the meeting cost is calculated</h2>

          <p>
            The basic formula is:
          </p>

          <div className="card">
            <p
              style={{
                fontSize: "1.1rem",
                fontWeight: 800,
                margin: 0,
              }}
            >
              Meeting cost = attendees × hourly cost × meeting duration
            </p>
          </div>

          <p>
            For recurring meetings, the calculator also estimates monthly and
            yearly cost based on how often the meeting takes place.
          </p>
        </section>

        <section className="section prose">
          <h2>Other useful tools</h2>

          <ul>
            <li>
              <Link
                href="/timezone-overlap"
                style={{ color: "var(--accent)" }}
              >
                Time Zone Overlap Calculator
              </Link>
            </li>

            <li>
              <Link
                href="/presentation-timer"
                style={{ color: "var(--accent)" }}
              >
                Presentation Timer
              </Link>
            </li>

            <li>
              <Link
                href="/pomodoro-timer"
                style={{ color: "var(--accent)" }}
              >
                Pomodoro Timer
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}