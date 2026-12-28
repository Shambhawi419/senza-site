import type { Metadata } from "next";
import OnboardingForm from "@/components/OnboardingForm";
import { coreSections, growthSections } from "@/lib/onboarding";
import s from "../../inner.module.css";

export const metadata: Metadata = {
  title: "Growth Onboarding · Senza AI",
  description:
    "Complete the Growth onboarding form: Core questions plus lead follow-up, reminders, and reporting.",
};

export default function GrowthOnboardingPage() {
  const allSections = [...coreSections, ...growthSections];

  return (
    <>
      <header className={s.pageHeader}>
        <div className="container">
          <div className={s.pageHeadInner}>
            <span className="eyebrow">Growth onboarding</span>
            <h1 className={`${s.pageTitle} display`}>
              Tell us <em>everything.</em>
            </h1>
            <p className={s.pageLead}>
              48 questions, 10 sections. Takes about 25 minutes. Covers
              inbound, outbound, reminders, and reporting.
            </p>
          </div>
        </div>
      </header>
      <OnboardingForm sections={allSections} formName="Growth" />
    </>
  );
}
