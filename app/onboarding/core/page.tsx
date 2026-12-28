import type { Metadata } from "next";
import OnboardingForm from "@/components/OnboardingForm";
import { coreSections } from "@/lib/onboarding";
import s from "../../inner.module.css";

export const metadata: Metadata = {
  title: "Core Onboarding · Senza AI",
  description:
    "Complete the Core onboarding form so we can build your AI voice agent.",
};

export default function CoreOnboardingPage() {
  return (
    <>
      <header className={s.pageHeader}>
        <div className="container">
          <div className={s.pageHeadInner}>
            <span className="eyebrow">Core onboarding</span>
            <h1 className={`${s.pageTitle} display`}>
              Tell us about <br />
              your <em>business.</em>
            </h1>
            <p className={s.pageLead}>
              34 questions, 7 sections. Takes about 15 minutes. Your answers go
              straight to our build team.
            </p>
          </div>
        </div>
      </header>
      <OnboardingForm sections={coreSections} formName="Core" />
    </>
  );
}
