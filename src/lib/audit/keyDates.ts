/*
 * Audit key dates shown on the Audit page. Every entry is taken from an official page that was read on the date below
 * (see docs/AUDIT_SOURCE_NOTES.md). Re-check them when a new ISA (UK) revision is published, and update this date.
 */
export const AUDIT_DATES_CHECKED = "30 November 2026";

export type AuditKeyDate = {
  when: string;
  status: "coming" | "in-force";
  title: string;
  detail: string;
  source: { label: string; url: string };
};

const FRC = "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics";

export const AUDIT_KEY_DATES: AuditKeyDate[] = [
  {
    when: "1 April 2028",
    status: "coming",
    title: "Enhanced directors' statement for audit-exempt companies",
    detail: "Directors of companies using the audit exemption will have to make a fuller statement on the balance sheet, naming the exemption and confirming the company qualifies.",
    source: { label: "gov.uk: Life of a company, part 1 (accounts)", url: "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts" },
  },
  {
    when: "15 December 2026",
    status: "coming",
    title: "Revised ISA (UK) 240, 570 and 700 take effect",
    detail: "The March 2026 revisions of the fraud standard (240) and the going concern standard (570), and the May 2026 revision of the auditor's report standard (700), apply to audits of financial statements for periods commencing on or after this date. Until then the earlier editions stay in force.",
    source: { label: "FRC: auditing standards (ISA (UK))", url: `${FRC}/auditing-standards/` },
  },
  {
    when: "6 April 2025",
    status: "in-force",
    title: "Higher audit exemption thresholds for small companies",
    detail: "For financial years beginning on or after this date a company can use the small company audit exemption if it meets two of three tests: turnover up to £15m, balance sheet total up to £7.5m, and up to 50 employees. (Before then: £10.2m, £5.1m and 50.)",
    source: { label: "gov.uk: Audit exemptions for private limited companies", url: "https://www.gov.uk/audit-exemptions-for-private-limited-companies" },
  },
  {
    when: "15 December 2024",
    status: "in-force",
    title: "Revised Ethical Standard 2024",
    detail: "The FRC's Ethical Standard for auditors, published 15 January 2024, took effect on 15 December 2024.",
    source: { label: "FRC: Ethical Standard for auditors", url: `${FRC}/ethical-standard-for-auditors/` },
  },
  {
    when: "15 December 2022",
    status: "in-force",
    title: "Quality management: ISQM (UK) 1 and 2, and ISA (UK) 220 (Revised July 2021)",
    detail: "Firm-level quality management and engagement quality reviews under ISQM (UK) 1 and 2, with the revised engagement-level standard ISA (UK) 220, apply to the periods and reviews set out on the FRC pages.",
    source: { label: "FRC: ISQM (UK) 1", url: `${FRC}/auditing-standards/isqm-uk-1/` },
  },
  {
    when: "15 December 2021",
    status: "in-force",
    title: "Risk assessment: ISA (UK) 315 (Revised July 2020)",
    detail: "The revised risk assessment standard applies to audits of financial statements for periods beginning on or after this date.",
    source: { label: "FRC: ISA (UK) 315", url: `${FRC}/auditing-standards/isa-uk-315/` },
  },
];
