import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import s from "../inner.module.css";

export const metadata: Metadata = {
  title: "Onboarding · Senza AI",
  description:
    "Start your Senza AI onboarding. Choose the Core or Growth form to tell us everything we need to build your voice agent.",
};

export default function OnboardingPage() {
  return (
    <>
      <header className={s.pageHeader}>
        <div className="container">
          <div className={s.pageHeadInner}>
            <span className="eyebrow">Onboarding</span>
            <h1 className={`${s.pageTitle} display`}>
              Let&rsquo;s build your <br />
              <em>voice agent.</em>
            </h1>
            <p className={s.pageLead}>
              Pick the form that matches your plan. Everything you share here
              goes straight to our build team.
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "1px",
              background: "var(--line)",
              border: "1px solid var(--line)",
            }}
          >
            <Reveal
              style={{
                background: "var(--bg)",
                padding: "clamp(2rem, 4vw, 3.5rem)",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <span className="eyebrow">Plan 1</span>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 300,
                }}
              >
                Core
              </h2>
              <p style={{ color: "var(--muted)", maxWidth: "36ch", lineHeight: 1.6 }}>
                34 questions covering your business, phone setup, services,
                hours, callers, voice design, and alerts. Everything we need
                for a standard inbound agent.
              </p>
              <Link
                href="/onboarding/core"
                className="btn btn--primary"
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                Start Core form
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </Reveal>

            <Reveal
              delay={0.05}
              style={{
                background: "var(--bg)",
                padding: "clamp(2rem, 4vw, 3.5rem)",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <span className="eyebrow">Plan 2</span>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 300,
                }}
              >
                Growth
              </h2>
              <p style={{ color: "var(--muted)", maxWidth: "36ch", lineHeight: 1.6 }}>
                All 34 Core questions plus 14 more on lead follow-up,
                appointment reminders, and monthly reporting. For businesses
                ready to grow outbound.
              </p>
              <Link
                href="/onboarding/growth"
                className="btn btn--primary"
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                Start Growth form
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
