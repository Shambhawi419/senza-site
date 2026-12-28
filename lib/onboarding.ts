export type Field =
  | { name: string; type: "text" | "email" | "tel"; label?: string; placeholder?: string; required?: boolean }
  | { name: string; type: "textarea"; label?: string; placeholder?: string; rows?: number; required?: boolean }
  | { name: string; type: "radio"; label?: string; options: string[]; required?: boolean }
  | { name: string; type: "checkbox"; label?: string; options: string[] }
  | {
      name: string;
      type: "conditional";
      showWhen: { field: string; values: string[] };
      inputType?: "text" | "textarea";
      label?: string;
      placeholder?: string;
      rows?: number;
    };

export interface Question {
  label: string;
  hint?: string;
  fields: Field[];
}

export interface FormSection {
  id: string;
  title: string;
  questions: Question[];
}

const DISCUSS = "Not sure, let\u2019s discuss";

export const coreSections: FormSection[] = [
  {
    id: "business",
    title: "Business",
    questions: [
      {
        label: "What is your legal business name, and what name should the agent say?",
        fields: [
          { name: "biz_legal_name", type: "text", label: "Legal business name", placeholder: "e.g. ABC Plumbing LLC", required: true },
          { name: "biz_agent_name", type: "text", label: "Name the agent should say", placeholder: "e.g. ABC Plumbing" },
        ],
      },
      {
        label: "What is your business address and website?",
        fields: [
          { name: "biz_address", type: "text", label: "Address", placeholder: "Street, city, state, ZIP" },
          { name: "biz_website", type: "text", label: "Website", placeholder: "https://\u2026" },
        ],
      },
      {
        label: "What is the owner\u2019s name, email and mobile?",
        fields: [
          { name: "owner_name", type: "text", label: "Name", placeholder: "Full name", required: true },
          { name: "owner_email", type: "email", label: "Email", placeholder: "you@company.com", required: true },
          { name: "owner_mobile", type: "tel", label: "Mobile", placeholder: "+1 555 000 0000" },
        ],
      },
      {
        label: "What time zone are you in?",
        fields: [
          { name: "biz_timezone", type: "radio", options: ["Eastern", "Central", "Mountain", "Pacific", "Other"] },
          { name: "biz_timezone_other", type: "conditional", showWhen: { field: "biz_timezone", values: ["Other"] }, label: "Please specify", placeholder: "e.g. Hawaii-Aleutian" },
        ],
      },
    ],
  },
  {
    id: "phone",
    title: "Phone setup",
    questions: [
      {
        label: "What number do customers call now, and who is your phone provider?",
        fields: [
          { name: "phone_number", type: "tel", label: "Customer-facing number", placeholder: "+1 555 000 0000" },
          { name: "phone_provider", type: "text", label: "Phone provider", placeholder: "e.g. AT&T, RingCentral" },
        ],
      },
      {
        label: "Can you set up call forwarding?",
        fields: [
          { name: "call_forwarding", type: "radio", options: ["Yes", "Someone else manages it", DISCUSS] },
        ],
      },
      {
        label: "Which calls should the agent take?",
        fields: [
          { name: "which_calls", type: "radio", options: ["All calls", "Missed calls only", "After hours only", DISCUSS] },
        ],
      },
      {
        label: "Have you created a Twilio account? If not, sign up at twilio.com.",
        fields: [
          { name: "twilio", type: "radio", options: ["Yes", "No", DISCUSS] },
          { name: "twilio_email", type: "conditional", showWhen: { field: "twilio", values: ["Yes"] }, label: "Which email is it under?", placeholder: "twilio@company.com" },
        ],
      },
      {
        label: "About how many calls do you get in a month?",
        fields: [
          { name: "monthly_calls", type: "radio", options: ["Under 50", "50 to 100", "100 to 170", "More than 170", DISCUSS] },
        ],
      },
    ],
  },
  {
    id: "services",
    title: "Services",
    questions: [
      {
        label: "Which services do you offer, and which jobs do you turn down?",
        fields: [
          { name: "services_offered", type: "textarea", placeholder: "List services you offer and any you turn down\u2026", rows: 4 },
        ],
      },
      {
        label: "Which cities or ZIP codes do you cover?",
        fields: [
          { name: "service_area", type: "text", placeholder: "e.g. Austin, Round Rock, 78701\u201378705" },
        ],
      },
      {
        label: "Who do you serve?",
        fields: [
          { name: "customer_type", type: "radio", options: ["Homes", "Businesses", "Both"] },
        ],
      },
    ],
  },
  {
    id: "hours",
    title: "Hours & booking",
    questions: [
      {
        label: "What are your business hours and holidays?",
        fields: [
          { name: "business_hours", type: "textarea", placeholder: "e.g. Mon\u2013Fri 8am\u20136pm, closed Thanksgiving & Christmas\u2026", rows: 3 },
        ],
      },
      {
        label: "Which calendar or CRM do you use?",
        fields: [
          { name: "calendar_crm", type: "radio", options: ["Jobber", "Housecall Pro", "ServiceTitan", "Google Calendar", "Other", DISCUSS] },
          { name: "calendar_crm_other", type: "conditional", showWhen: { field: "calendar_crm", values: ["Other"] }, label: "Which one?", placeholder: "e.g. Calendly, HubSpot" },
        ],
      },
      {
        label: "Which days and times can we book inspections?",
        fields: [
          { name: "inspection_times", type: "textarea", placeholder: "e.g. Mon\u2013Fri 9am\u20134pm, Sat mornings", rows: 2 },
        ],
      },
      {
        label: "How long is a visit, how much travel time do you need, and how many visits can you do per day?",
        fields: [
          { name: "visit_logistics", type: "textarea", placeholder: "e.g. 1 hour per visit, 30 min travel, up to 6/day", rows: 3 },
        ],
      },
      {
        label: "How much notice do you need, and who gets the appointment?",
        fields: [
          { name: "booking_notice", type: "textarea", placeholder: "e.g. 24 hours, appointment goes to John (lead tech)", rows: 2 },
        ],
      },
      {
        label: "How should reschedules and cancellations work?",
        fields: [
          { name: "reschedule_policy", type: "textarea", placeholder: "Describe your policy or type \u201cLet\u2019s discuss\u201d", rows: 3 },
        ],
      },
    ],
  },
  {
    id: "callers",
    title: "Callers",
    questions: [
      {
        label: "What should the agent collect besides name, phone, address and problem?",
        fields: [
          { name: "extra_collection", type: "textarea", placeholder: "e.g. property type, square footage, preferred time\u2026", rows: 3 },
        ],
      },
      {
        label: "Who should be turned away?",
        fields: [
          { name: "turn_away", type: "textarea", placeholder: "e.g. commercial jobs, locations outside service area\u2026", rows: 3 },
        ],
      },
      {
        label: "What counts as an emergency?",
        fields: [
          { name: "emergency_definition", type: "textarea", placeholder: "e.g. burst pipe, gas leak, no heat in winter\u2026", rows: 3 },
        ],
      },
      {
        label: "When should the agent transfer to a person, to which number, and what if nobody answers?",
        fields: [
          { name: "transfer_rules", type: "textarea", placeholder: "e.g. emergencies \u2192 (555) 000-0000; if no answer, take message and text owner", rows: 4 },
        ],
      },
    ],
  },
  {
    id: "agent-voice",
    title: "What the agent says",
    questions: [
      {
        label: "Is the inspection free, and can the agent give any prices?",
        fields: [
          { name: "pricing_policy", type: "textarea", placeholder: "e.g. free inspection, no quotes over the phone\u2026", rows: 3 },
        ],
      },
      {
        label: "What should the agent mention about financing, warranty and licensing?",
        fields: [
          { name: "financing_warranty", type: "textarea", placeholder: "e.g. licensed & insured, 1-year warranty on labor, financing available\u2026", rows: 3 },
        ],
      },
      {
        label: "What should the agent never say or promise?",
        fields: [
          { name: "never_say", type: "textarea", placeholder: "e.g. never quote exact prices, never guarantee same-day service\u2026", rows: 3 },
        ],
      },
      {
        label: "What greeting, tone and voice do you want?",
        fields: [
          { name: "greeting_tone", type: "textarea", label: "Greeting & tone", placeholder: 'e.g. "Thanks for calling ABC Plumbing, how can I help?" \u2014 friendly and professional', rows: 3 },
          { name: "voice_type", type: "radio", label: "Voice", options: ["Male", "Female", "Cloned voice", DISCUSS] },
          { name: "clone_details", type: "conditional", showWhen: { field: "voice_type", values: ["Cloned voice"] }, inputType: "textarea", label: "Whose voice, and will they give written permission and a recording?", placeholder: "Name of the person, and confirmation they\u2019ll provide consent + recording", rows: 3 },
        ],
      },
      {
        label: "Do you need the agent to speak Spanish?",
        fields: [
          { name: "spanish", type: "radio", options: ["Yes", "No", DISCUSS] },
        ],
      },
    ],
  },
  {
    id: "alerts",
    title: "Alerts, consent & contacts",
    questions: [
      {
        label: "Where should alerts and call summaries go?",
        fields: [
          { name: "alert_destination", type: "radio", options: ["Email", "CRM", "Both", DISCUSS] },
        ],
      },
      {
        label: "Are calls okay to record, and what disclosure should play?",
        fields: [
          { name: "recording_consent", type: "radio", options: ["Yes", "No", DISCUSS] },
          { name: "disclosure_text", type: "conditional", showWhen: { field: "recording_consent", values: ["Yes"] }, inputType: "textarea", label: "What disclosure should play?", placeholder: 'e.g. "This call may be recorded for quality purposes"', rows: 2 },
        ],
      },
      {
        label: "Who approves the agent before it goes live, and who do we contact about changes?",
        fields: [
          { name: "approval_contacts", type: "textarea", placeholder: "Name(s), role, phone or email", rows: 3 },
        ],
      },
      {
        label: "What is your billing email?",
        fields: [
          { name: "billing_email", type: "email", placeholder: "billing@company.com" },
        ],
      },
      {
        label: "Do you have the Zoom desktop app, so you can give us remote access to make changes?",
        fields: [
          { name: "zoom_app", type: "radio", options: ["Yes", "No", DISCUSS] },
        ],
      },
      {
        label: "What is your business EIN?",
        hint: "We\u2019ll discuss this if you\u2019re unsure.",
        fields: [
          { name: "business_ein", type: "text", placeholder: "XX-XXXXXXX" },
        ],
      },
      {
        label: "Is every booking and blocked time in your calendar, so the agent can see which slots are free?",
        fields: [
          { name: "calendar_complete", type: "radio", options: ["Yes", "Some are kept elsewhere", DISCUSS] },
          { name: "calendar_elsewhere", type: "conditional", showWhen: { field: "calendar_complete", values: ["Some are kept elsewhere"] }, label: "Where else are they kept?", placeholder: "e.g. whiteboard, paper schedule, another app" },
        ],
      },
    ],
  },
];

export const growthSections: FormSection[] = [
  {
    id: "lead-followup",
    title: "Lead follow-up",
    questions: [
      {
        label: "Where do your leads come from?",
        fields: [
          { name: "lead_sources", type: "checkbox", options: ["Website form", "Google", "Facebook", "Old estimates", "Other"] },
        ],
      },
      {
        label: "Did those people agree to be called or texted, and can you show how?",
        fields: [
          { name: "consent_proof", type: "textarea", placeholder: "Describe how consent was collected, or type \u201cLet\u2019s discuss\u201d", rows: 3 },
        ],
      },
      {
        label: "How fast should we call a new lead?",
        fields: [
          { name: "lead_call_speed", type: "textarea", placeholder: "e.g. within 5 minutes, within 1 hour\u2026", rows: 2 },
        ],
      },
      {
        label: "How many tries, over how many days, and at what hours?",
        fields: [
          { name: "lead_attempts", type: "textarea", placeholder: "e.g. 3 tries over 2 days, between 9am and 7pm", rows: 3 },
        ],
      },
      {
        label: "What is the goal of the call?",
        fields: [
          { name: "call_goal", type: "radio", options: ["Book a visit", "Qualify the lead", "Revive an old quote", DISCUSS] },
        ],
      },
      {
        label: "Do you have a do-not-call list?",
        fields: [
          { name: "dnc_list", type: "radio", options: ["Yes", "No", DISCUSS] },
        ],
      },
      {
        label: "How will we receive your leads?",
        fields: [
          { name: "lead_delivery", type: "radio", options: ["Spreadsheet", "CRM", "Web form", DISCUSS] },
        ],
      },
      {
        label: "If a lead asks us to stop calling, how should we tell you?",
        fields: [
          { name: "opt_out_notification", type: "radio", options: ["Email", "CRM note", DISCUSS] },
        ],
      },
    ],
  },
  {
    id: "reminders",
    title: "Reminders",
    questions: [
      {
        label: "When should reminders go out?",
        fields: [
          { name: "reminder_timing", type: "radio", options: ["Day before", "2 hours before", "Both", DISCUSS] },
        ],
      },
      {
        label: "How should reminders be sent?",
        fields: [
          { name: "reminder_method", type: "radio", options: ["Call", "Text", "Both", DISCUSS] },
        ],
      },
      {
        label: "What should happen if the customer wants to cancel or move the visit?",
        fields: [
          { name: "cancel_reschedule", type: "textarea", placeholder: "Describe your preferred flow, or type \u201cLet\u2019s discuss\u201d", rows: 3 },
        ],
      },
    ],
  },
  {
    id: "report",
    title: "Monthly report",
    questions: [
      {
        label: "Which numbers matter to you?",
        fields: [
          { name: "report_metrics", type: "checkbox", options: ["Calls", "Bookings", "Missed calls", "Revenue"] },
        ],
      },
      {
        label: "Who should receive the report, and at what email?",
        fields: [
          { name: "report_recipients", type: "textarea", placeholder: "Name and email for each person", rows: 2 },
        ],
      },
      {
        label: "How do you want the report?",
        fields: [
          { name: "report_format", type: "radio", options: ["By email", "On a call"] },
        ],
      },
    ],
  },
];
