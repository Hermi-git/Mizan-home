/**
 * Vetted knowledge base — the ONLY source the assistant may answer from.
 *
 * Every entry must be verified by the Domain/QA lead (issue #7/#16) against the
 * cited instrument. The AI is prompted to never invent laws, clinics, or numbers;
 * if nothing is retrieved, it must say it does not know and offer a human handoff.
 *
 * Classification: GREEN (public legal/helpline info).
 */

export interface KbEntry {
  id: string;
  title: string;
  tags: string[];
  /** Short, plain-language, grounded text. */
  body: string;
  source: string;
}

export const KNOWLEDGE_BASE: KbEntry[] = [
  {
    id: "equal-family-rights",
    title: "Equal rights in marriage & family",
    tags: ["marriage", "family", "divorce", "property", "money", "salary", "control"],
    body: "Under the FDRE Constitution (Art. 34) and the Revised Family Code (2000), women and men have equal rights in marriage, during marriage, and at its dissolution. A spouse cannot lawfully seize your income or property or forbid you from managing your own earnings.",
    source: "FDRE Constitution Art. 34; Revised Family Code 2000",
  },
  {
    id: "equality-protection",
    title: "Right to equality & protection from harmful customs",
    tags: ["equality", "discrimination", "custom", "rights"],
    body: "Article 35 of the FDRE Constitution guarantees women equality and protection from laws and customs that oppress or cause bodily or mental harm.",
    source: "FDRE Constitution Art. 35",
  },
  {
    id: "criminalised-violence",
    title: "Violence is a crime",
    tags: ["rape", "domestic violence", "assault", "abduction", "trafficking", "report"],
    body: "The Criminal Code (2004) criminalises rape, abduction, domestic violence, human trafficking, and harmful traditional practices. These are offences you can report to the police; you are not required to stay silent.",
    source: "Criminal Code of Ethiopia 2004",
  },
  {
    id: "workplace-harassment",
    title: "Workplace sexual harassment is prohibited",
    tags: ["work", "workplace", "harassment", "employer", "job"],
    body: "Labour Proclamation No. 1156/2019 prohibits sexual harassment and discrimination at work. Public-sector protections also exist under Proclamation No. 1064/2017.",
    source: "Labour Proclamation No. 1156/2019",
  },
  {
    id: "how-to-report",
    title: "How to get help safely",
    tags: ["report", "help", "helpline", "shelter", "legal aid", "support", "where"],
    body: "You can call the free National GBV Helpline on 7711, the police on 991, or EWLA legal aid on +251 11 550 8394. One-Stop Centres provide medical care, counselling, and legal help in one place and keep your information confidential.",
    source: "National GBV Helpline; National GBV Case Management Guideline 2025",
  },
  {
    id: "data-protection",
    title: "Your personal data is protected",
    tags: ["privacy", "data", "confidential", "online"],
    body: "Ethiopia's Personal Data Protection Proclamation No. 1321/2024 protects your personal data. Services that collect your information must handle it lawfully and confidentially.",
    source: "Personal Data Protection Proclamation No. 1321/2024",
  },
];

/** Naive keyword retrieval — replace with embeddings only if time allows. */
export function retrieve(query: string, k = 3): KbEntry[] {
  const q = query.toLowerCase();
  const scored = KNOWLEDGE_BASE.map((entry) => {
    const hits =
      entry.tags.filter((t) => q.includes(t)).length +
      (q.includes(entry.title.toLowerCase()) ? 1 : 0);
    return { entry, hits };
  });
  const matched = scored.filter((s) => s.hits > 0).sort((a, b) => b.hits - a.hits);
  // If nothing matched, return the "how to report" entry as a safe default.
  if (matched.length === 0) {
    return [KNOWLEDGE_BASE.find((e) => e.id === "how-to-report")!];
  }
  return matched.slice(0, k).map((s) => s.entry);
}
