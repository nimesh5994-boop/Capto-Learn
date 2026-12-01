import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/dal";
import { needsConsent } from "@/lib/legal/consent";
import { TopNav } from "@/components/TopNav";
import { NAV_ITEMS, type NavKey } from "@/components/navItems";
import { categoriesFor } from "@/lib/navGroups";
import { CommandPalette, type PaletteItem } from "@/components/CommandPalette";
import { allLessons, getLesson, tracks } from "@/content";
import { LEVELS } from "@/content/types";
import { myProgress } from "@/lib/learning/progress";
import { orgHasFeature, planOf, trialDaysLeft } from "@/lib/plans";
import styles from "./shell.module.css";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const ctx = await requireUser();
  const { user, org, state, can } = ctx;
  // Everyone accepts the current Terms and Privacy Notice once; a new version asks again at the next sign-in.
  if (needsConsent(user.termsVersion)) redirect("/accept-terms");

  // Learning, research, the team view, then the practice's own administration and (Capto staff only) the
  // platform. Each item appears only when the person holds the permission behind it.
  const learn: NavKey[] = ["dashboard"];
  if (can("learning.view")) learn.push("learn", "review", "flashcards", "skillsCheck", "progress", "coach");
  const research: NavKey[] = ["events"];
  if (can("learning.view")) research.push("search", "rates", "cases", "calculators", "updates");
  if (can("research.use") && orgHasFeature(org, "research")) research.push("ask", "planning", "saved");
  if (can("research.register") && orgHasFeature(org, "research")) research.push("register");
  // Audit has a section of its own, so it can grow beyond the course (audit help, checklists, templates).
  const audit: NavKey[] = can("learning.view") ? ["audit"] : [];
  const manage: NavKey[] = [];
  if ((can("progress.view_team") || can("assignments.manage")) && orgHasFeature(org, "teamProgress")) manage.push("team");
  if (can("interviews.manage")) manage.push("interviews");

  const practice: NavKey[] = [];
  if (can("team.manage")) practice.push("admin.users", "admin.emails");
  if (can("roles.manage")) practice.push("admin.roles");
  if (can("settings.firm")) practice.push("admin.practice", "admin.branding");
  if (can("billing.manage") && !ctx.isInternal) practice.push("admin.billing");
  if (can("audit.view") && orgHasFeature(org, "auditLog")) practice.push("admin.activity");

  const platform: NavKey[] = [];
  if (ctx.platformCan("platform.firms.view")) platform.push("platform.firms");
  if (ctx.platformCan("platform.firms.invite")) platform.push("platform.invitations");
  if (ctx.platformCan("platform.firms.view")) platform.push("platform.emails");
  if (ctx.platformCan("platform.content.review")) platform.push("platform.knowledge", "platform.benchmark", "platform.askLog", "platform.planningQa");
  if (ctx.platformCan("platform.team.manage")) platform.push("platform.team", "platform.roles");

  // "Review centre" is a platform item, gated on the content-review permission.
  const reviewCentre: NavKey[] = ctx.platformCan("platform.content.review") ? ["platform.content"] : [];
  const categories = categoriesFor([...learn, ...research, ...audit, ...manage, ...reviewCentre, ...practice, ...platform]);
  const adminLabel = ctx.isInternal ? "Workspace admin" : "Practice admin";
  const categoryHint = (id: string, label: string) => (id === "admin" ? adminLabel : id === "platform" ? "Platform admin" : label);

  // Quick-jump index: every page this person can open, every course and every lesson.
  const SHORTCUT: Partial<Record<NavKey, string>> = { dashboard: "d", learn: "c", review: "r", flashcards: "f", progress: "p", coach: "o", search: "s", updates: "u", ask: "a", team: "t", interviews: "i", "platform.content": "v" };
  const canLearn = can("learning.view");
  const palette: PaletteItem[] = [
    ...categories.flatMap((c) => c.keys.map((k) => ({ href: NAV_ITEMS[k].href, label: NAV_ITEMS[k].label, group: "Pages" as const, hint: categoryHint(c.id, c.label), key: SHORTCUT[k] }))),
    { href: "/account", label: "My account", group: "Pages" as const },
    ...(canLearn ? [{ href: "/cpd", label: "CPD record", group: "Pages" as const, hint: "Log and download your CPD" }] : []),
    ...(canLearn
      ? [
          ...tracks().map((t) => ({ href: `/learn/${t.slug}`, label: t.title, group: "Courses" as const, hint: t.summary })),
          ...allLessons().map((r) => ({ href: `/learn/${r.id}`, label: r.lesson.title, group: "Lessons" as const, hint: `${r.track.title} · ${LEVELS[r.lesson.level].label}` })),
        ]
      : []),
  ];

  // The lesson most recently worked on and not yet finished.
  let continueLesson: { href: string; title: string; course: string } | null = null;
  if (canLearn) {
    const last = [...(await myProgress(user.id)).values()].filter((p) => p.status === "started" && getLesson(p.lessonId)).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())[0];
    const ref = last && getLesson(last.lessonId);
    if (ref) continueLesson = { href: `/learn/${ref.id}`, title: ref.lesson.title, course: ref.track.title };
  }

  // Site map in the footer: the same pages this person can already reach from the top navigation, plus the CPD record and
  // the editorial standards page.
  const footerCols = categories
    .filter((c) => c.id === "learn" || c.id === "research" || c.id === "tools")
    .map((c) => ({
      label: c.label,
      links: [
        ...c.keys.map((k) => ({ href: NAV_ITEMS[k].href, label: NAV_ITEMS[k].label })),
        ...(c.id === "learn" && canLearn ? [{ href: "/cpd", label: "CPD record" }] : []),
      ],
    }));
  footerCols.push({
    label: "About",
    links: [
      { href: "/editorial", label: "Editorial standards and accuracy" },
      { href: "/legal/terms", label: "Terms of Use" },
      { href: "/legal/privacy", label: "Privacy Notice" },
      { href: "/legal/ai", label: "AI and accuracy" },
      { href: "/legal/cookies", label: "Cookies" },
      { href: "/legal/subprocessors", label: "Sub-processors" },
      { href: "/account", label: "My account" },
    ],
  });

  const days = trialDaysLeft(org.trialEndsAt);
  const billingLink = can("billing.manage") ? (
    <Link href="/admin/billing">Choose a plan</Link>
  ) : (
    <span>Ask your firm&apos;s owner to choose a plan.</span>
  );

  return (
    <div className={styles.shell}>
      <TopNav firmName={ctx.isInternal ? `${org.name} · Capto internal` : org.name} userName={user.name} roleLabel={ctx.roleLabel} categories={categories} adminLabel={adminLabel} continueLesson={continueLesson} visibleKeys={categories.flatMap((c) => c.keys)} railOpen={false} />
      <CommandPalette items={palette} canAsk={can("research.use") && orgHasFeature(org, "research")} />
      <div className={styles.body}>
      <main className={styles.main}>
        {state === "suspended" && (
          <div className="alert alert-error" style={{ marginBottom: 18 }}>
            This account is suspended{org.suspendedReason ? ` — ${org.suspendedReason}` : ""}. You can view your progress but can&apos;t take lessons or use Ask Capto. Contact support to restore access.
          </div>
        )}
        {state === "trial_expired" && (
          <div className="alert alert-warning" style={{ marginBottom: 18 }}>
            Your free trial has ended, so lessons and Ask Capto are paused. {billingLink}
          </div>
        )}
        {state === "trial" && days <= 5 && (
          <div className="alert alert-info" style={{ marginBottom: 18 }}>
            {days === 0 ? "Your trial ends today." : `${days} day${days === 1 ? "" : "s"} left of your ${planOf("trial").label.toLowerCase()}.`} {billingLink}
          </div>
        )}
        {children}
      </main>
      <footer className={styles.footer} aria-label="Site map">
        <div className={styles.footInner}>
          {footerCols.map((c) => (
            <div key={c.label} className={styles.footCol}>
              <h4>{c.label}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.footNote}>
          Capto Learn · Capto Cloud Ltd, part of the Affinity Associates Group. Answers come from official HMRC, GOV.UK and Companies House sources and are a research aid for qualified staff, not advice to the public.
        </p>
      </footer>
      </div>
    </div>
  );
}
