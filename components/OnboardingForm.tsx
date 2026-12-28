"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { FormSection, Field } from "@/lib/onboarding";
import { site } from "@/lib/content";
import styles from "./OnboardingForm.module.css";

interface Props {
  sections: FormSection[];
  formName: string;
}

export default function OnboardingForm({ sections, formName }: Props) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [checks, setChecks] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const section = sections[step];
  const total = sections.length;
  const progress = ((step + 1) / total) * 100;

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    scrollToTop();
  }, [step]);

  const set = useCallback((name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
  }, []);

  const toggleCheck = useCallback((name: string, option: string) => {
    setChecks((prev) => {
      const arr = prev[name] || [];
      return {
        ...prev,
        [name]: arr.includes(option)
          ? arr.filter((o) => o !== option)
          : [...arr, option],
      };
    });
  }, []);

  const formatSubmission = useCallback(() => {
    const lines: string[] = [`SENZA AI \u2014 ${formName} ONBOARDING`, ""];
    let qNum = 0;
    for (const sec of sections) {
      lines.push(`\u2500\u2500 ${sec.title.toUpperCase()} \u2500\u2500`, "");
      for (const q of sec.questions) {
        qNum++;
        lines.push(`${qNum}. ${q.label}`);
        for (const f of q.fields) {
          if (f.type === "conditional") continue;
          const label = f.label ? `   ${f.label}: ` : "   ";
          if (f.type === "checkbox") {
            const selected = checks[f.name] || [];
            lines.push(`${label}${selected.length ? selected.join(", ") : "\u2014"}`);
          } else {
            lines.push(`${label}${values[f.name] || "\u2014"}`);
          }
          if (f.type === "radio") {
            const conditionals = q.fields.filter(
              (cf): cf is Extract<Field, { type: "conditional" }> =>
                cf.type === "conditional" && cf.showWhen.field === f.name
            );
            for (const cf of conditionals) {
              if (cf.showWhen.values.includes(values[f.name] || "")) {
                lines.push(`   ${cf.label || ""}: ${values[cf.name] || "\u2014"}`);
              }
            }
          }
        }
        lines.push("");
      }
    }
    return lines.join("\n");
  }, [sections, formName, values, checks]);

  const handleSubmit = () => {
    const text = formatSubmission();
    const subject = encodeURIComponent(
      `${formName} Onboarding: ${values.biz_legal_name || "New client"}`
    );
    const body = encodeURIComponent(text);
    navigator.clipboard?.writeText(text);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(formatSubmission());
  };

  if (submitted) {
    return (
      <div className={`${styles.success} container`}>
        <span className={styles.successIcon}>\u2713</span>
        <h2 className={styles.successTitle}>
          You\u2019re all <em>set.</em>
        </h2>
        <p className={styles.successNote}>
          Your answers have been copied to clipboard and your email client should
          be open with everything filled in. If not, use the button below.
        </p>
        <div className={styles.successActions}>
          <button className="btn btn--primary" onClick={handleCopy}>
            Copy answers again
          </button>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              `${formName} Onboarding: ${values.biz_legal_name || "New client"}`
            )}`}
            className="btn btn--ghost"
          >
            Open email
            <span className="arrow" aria-hidden="true">\u2192</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Progress */}
      <div className={styles.progress} ref={topRef}>
        <div className={styles.progressInner}>
          <span className={styles.progressLabel}>
            {step + 1} / {total}
          </span>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className={styles.pills} style={{ marginTop: "0.75rem" }}>
          {sections.map((s, i) => (
            <button
              key={s.id}
              className={`${styles.pill} ${
                i === step
                  ? styles.pillActive
                  : i < step
                  ? styles.pillDone
                  : ""
              }`}
              onClick={() => setStep(i)}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Current section */}
      <div className={`${styles.step} container`}>
        <div className={styles.stepHeader}>
          <div className={styles.stepNumber}>
            Section {String(step + 1).padStart(2, "0")}
          </div>
          <h2 className={styles.stepTitle}>{section.title}</h2>
        </div>

        <div className={styles.questions}>
          {section.questions.map((q, qi) => (
            <div key={qi} className={styles.question}>
              <p className={styles.qLabel}>{q.label}</p>
              {q.hint && <p className={styles.qHint}>{q.hint}</p>}
              <div className={styles.qFields}>
                {q.fields.map((f) => (
                  <FieldRenderer
                    key={f.name}
                    field={f}
                    value={values[f.name] || ""}
                    checked={checks[f.name] || []}
                    allValues={values}
                    onChange={set}
                    onToggle={toggleCheck}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className={styles.nav}>
          {step > 0 && (
            <button className={styles.navBack} onClick={() => setStep(step - 1)}>
              \u2190 Back
            </button>
          )}
          <div className={styles.navSpacer} />
          {step < total - 1 ? (
            <button
              className="btn btn--primary"
              onClick={() => setStep(step + 1)}
            >
              Continue
              <span className="arrow" aria-hidden="true">\u2192</span>
            </button>
          ) : (
            <button className="btn btn--primary" onClick={handleSubmit}>
              Submit
              <span className="arrow" aria-hidden="true">\u2192</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------- Field renderer ---------- */

function FieldRenderer({
  field,
  value,
  checked,
  allValues,
  onChange,
  onToggle,
}: {
  field: Field;
  value: string;
  checked: string[];
  allValues: Record<string, string>;
  onChange: (name: string, value: string) => void;
  onToggle: (name: string, option: string) => void;
}) {
  switch (field.type) {
    case "text":
    case "email":
    case "tel":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <input
            className={styles.input}
            type={field.type}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onChange(field.name, e.target.value)}
          />
        </div>
      );

    case "textarea":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <textarea
            className={styles.textarea}
            placeholder={field.placeholder}
            rows={field.rows || 3}
            value={value}
            onChange={(e) => onChange(field.name, e.target.value)}
          />
        </div>
      );

    case "radio":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <div className={styles.optionGroup}>
            {field.options.map((opt) => (
              <label
                key={opt}
                className={`${styles.optionLabel} ${
                  value === opt ? styles.selected : ""
                }`}
              >
                <input
                  type="radio"
                  name={field.name}
                  value={opt}
                  checked={value === opt}
                  onChange={() => onChange(field.name, opt)}
                />
                <span className={styles.optionDot} />
                {opt}
              </label>
            ))}
          </div>
        </div>
      );

    case "checkbox":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <div className={styles.optionGroup}>
            {field.options.map((opt) => (
              <label
                key={opt}
                className={`${styles.optionLabel} ${
                  checked.includes(opt) ? styles.selected : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked.includes(opt)}
                  onChange={() => onToggle(field.name, opt)}
                />
                <span className={styles.optionCheck}>
                  <span className={styles.checkMark}>\u2713</span>
                </span>
                {opt}
              </label>
            ))}
          </div>
        </div>
      );

    case "conditional": {
      const visible = field.showWhen.values.includes(
        allValues[field.showWhen.field] || ""
      );
      const InputTag = field.inputType === "textarea" ? "textarea" : "input";
      return (
        <div
          className={`${styles.conditional} ${
            visible ? styles.conditionalOpen : ""
          }`}
        >
          <div className={styles.fieldWrap}>
            {field.label && (
              <span className={styles.fieldLabel}>{field.label}</span>
            )}
            <InputTag
              className={
                field.inputType === "textarea" ? styles.textarea : styles.input
              }
              placeholder={field.placeholder}
              value={allValues[field.name] || ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                onChange(field.name, e.target.value)
              }
              {...(field.inputType === "textarea" && field.rows
                ? { rows: field.rows }
                : {})}
            />
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
