import type { Track } from "../../types";
import { lesson as l0 } from "./lessons/audit-overview-and-the-isa-uk-framework";
import { lesson as l1 } from "./lessons/ethics-independence-and-the-ethical-standard";
import { lesson as l2 } from "./lessons/engagement-acceptance-and-the-engagement-letter";
import { lesson as l3 } from "./lessons/quality-management-and-the-audit-file";
import { lesson as l4 } from "./lessons/planning-and-understanding-the-entity";
import { lesson as l5 } from "./lessons/risk-assessment-and-significant-risks";
import { lesson as l6 } from "./lessons/materiality-and-misstatements";
import { lesson as l7 } from "./lessons/responding-to-risk-audit-evidence-and-sampling";
import { lesson as l8 } from "./lessons/fraud-and-laws-and-regulations";
import { lesson as l9 } from "./lessons/going-concern-isa-uk-570";
import { lesson as l10 } from "./lessons/completion-representations-and-subsequent-events";
import { lesson as l11 } from "./lessons/audit-reports-and-modified-opinions";

/*
 * The audit course lives in its own section of the app (the Audit menu). It is an AI draft built from FRC and gov.uk material:
 * see docs/AUDIT_SOURCE_NOTES.md for what was verified, and docs/AUDIT_REVIEWER_CHECKLIST.md for what a qualified auditor must confirm.
 */
const track: Track = {
  slug: "audit",
  title: "Audit and ISA (UK)",
  icon: "FileSearch",
  summary: "How a UK audit of a private company works under the FRC's ISAs (UK): acceptance and ethics, planning and risk, evidence, fraud, going concern, completion and the audit report.",
  order: 16,
  modules: [
    { slug: "foundation", title: "Foundation", level: "foundation", summary: "What an audit is, ethics and independence, accepting the engagement, and quality management.", lessons: [l0, l1, l2, l3] },
    {
      slug: "practitioner",
      title: "Practitioner",
      level: "practitioner",
      summary: "Planning, risk assessment, materiality, audit evidence and sampling, and fraud and laws and regulations.",
      lessons: [l4, l5, l6, l7, l8],
    },
    { slug: "advanced", title: "Advanced", level: "advanced", summary: "Going concern, completing the audit and the auditor's report.", lessons: [l9, l10, l11] },
  ],
};

export default track;
