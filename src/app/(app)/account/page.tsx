import { and, count, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { totpBackupCodes } from "@/lib/db/schema";
import { AuthenticatorCard } from "@/components/AuthenticatorCard";
import { isPlatformAdminEmail, requireUser } from "@/lib/auth/dal";
import { twoFactorActive } from "@/lib/auth/twoFactor";
import { isTwoFactorRequired } from "@/lib/auth/twoFactorRules";
import { changeMyPassword, saveMyDigest, setMyTwoFactor, signOutOtherDevices, updateMyProfile } from "@/app/actions/team";
import { tracks } from "@/content";
import { SettingsForm } from "@/components/SettingsForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PLATFORM_PERMISSIONS, PLATFORM_ROLES, permissionGroups } from "@/lib/rbac";
import { dateTime } from "@/lib/format";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const ctx = await requireUser();
  const { user, org } = ctx;
  const db = await getDb();
  const [{ n: backupLeft }] = await db.select({ n: count() }).from(totpBackupCodes).where(and(eq(totpBackupCodes.userId, user.id), isNull(totpBackupCodes.usedAt)));
  const twoFactorRequired =isTwoFactorRequired({ role: user.role, platformRole: ctx.platformRole, isPlatformAdminEmail: isPlatformAdminEmail(user.email) });
  const groups = permissionGroups()
    .map((g) => ({ ...g, items: g.items.filter((i) => ctx.can(i.key)) }))
    .filter((g) => g.items.length);

  return (
    <div style={{ maxWidth: 760 }} className="stack">
      <div className="page-head" style={{ marginBottom: 4 }}>
        <div>
          <div className="section-title" style={{ marginBottom: 4 }}>
            My account
          </div>
          <h1>{user.name}</h1>
          <p className="muted">
            {user.email} · {ctx.roleLabel} at {org.name} · last sign-in {dateTime(user.lastLoginAt)}
          </p>
        </div>
      </div>

      <SettingsForm action={updateMyProfile} title="Profile" description="How you appear to colleagues and in the activity log." submitLabel="Save profile">
        <div className="grid-2">
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" defaultValue={user.name} required autoComplete="name" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" value={user.email} readOnly disabled />
          </div>
          <div>
            <label htmlFor="jobTitle">Job title</label>
            <input id="jobTitle" name="jobTitle" defaultValue={user.jobTitle ?? ""} autoComplete="organization-title" placeholder="e.g. Client Manager" />
          </div>
          <div>
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" defaultValue={user.phone ?? ""} autoComplete="tel" />
          </div>
          <div>
            <label htmlFor="qualifications">Professional qualifications</label>
            <input id="qualifications" name="qualifications" defaultValue={user.qualifications ?? ""} placeholder="e.g. CTA, ACA" />
          </div>
        </div>
      </SettingsForm>

      <SettingsForm action={changeMyPassword} title="Password" description="At least 10 characters." submitLabel="Change password">
        <div className="grid-3">
          <div>
            <label htmlFor="currentPassword">Current password</label>
            <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required />
          </div>
          <div>
            <label htmlFor="newPassword">New password</label>
            <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" required />
          </div>
          <div>
            <label htmlFor="confirmPassword">Confirm new password</label>
            <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required />
          </div>
        </div>
      </SettingsForm>

      <SettingsForm
        action={setMyTwoFactor}
        title="Sign-in code"
        description="An extra step at sign-in: after your password, we email a 6-digit code that works once. It protects your account if your password is ever stolen or guessed."
        submitLabel="Save"
      >
        {twoFactorRequired ? (
          <p className="small" style={{ margin: 0 }}>
            <strong>Always on for your role.</strong> Owners, admins and platform staff are asked for an emailed code every time they sign in.
          </p>
        ) : (
          <label className="row" style={{ gap: 8, fontWeight: 500, color: "var(--text)" }}>
            <input type="checkbox" name="twoFactor" defaultChecked={user.twoFactorEnabled} /> Email me a code each time I sign in
          </label>
        )}
        {!twoFactorActive() && <p className="small muted" style={{ margin: 0 }}>Email sending isn&apos;t switched on for this site yet, so codes aren&apos;t being asked for.</p>}
      </SettingsForm>

      <AuthenticatorCard enabled={!!user.totpEnabledAt} backupLeft={backupLeft} appOnly={user.totpAppOnly} />

      <SettingsForm action={signOutOtherDevices} title="Signed-in devices" description="Signed in somewhere you no longer use, or on a shared computer? This ends every other session. This device stays signed in. Changing your password does the same." submitLabel="Sign out other devices">
        <span className="small muted">You can use this at any time without changing your password.</span>
      </SettingsForm>

      <SettingsForm
        action={saveMyDigest}
        title="Email settings"
        description="Every Monday: saved or approved answers whose guidance has changed, lessons whose sources changed, and HMRC and Companies House updates in your topics. Nothing is sent in a quiet week."
        submitLabel="Save"
      >
        <label className="row" style={{ gap: 8, fontWeight: 500, color: "var(--text)" }}>
          <input type="checkbox" name="digestEnabled" defaultChecked={user.digestEnabled} /> Send me the weekly update
          {(ctx.can("assignments.manage") || ctx.can("progress.view_team")) && <span className="small muted" style={{ fontWeight: 400 }}>(includes your team&apos;s overdue training)</span>}
        </label>
        <label className="row" style={{ gap: 8, fontWeight: 500, color: "var(--text)" }}>
          <input type="checkbox" name="trainingReminders" defaultChecked={user.trainingRemindersEnabled} /> Remind me when assigned training is due soon or overdue
        </label>
        {ctx.platformCan("platform.content.review") && (
          <>
            <input type="hidden" name="reviewerShown" value="1" />
            <label className="row" style={{ gap: 8, fontWeight: 500, color: "var(--text)" }}>
              <input type="checkbox" name="reviewerDigest" defaultChecked={user.reviewerDigestEnabled} /> Include the reviewer update in my Monday email (lessons with changed sources, new error reports, lessons awaiting review)
            </label>
          </>
        )}
        <p className="small muted" style={{ margin: 0 }}>
          Emails you can&apos;t switch off: invitations, password resets, newly assigned training, join request decisions and messages about your own work (such as a reviewer asking for changes to your answer).
        </p>
        <div className="small muted">Topics to follow (leave all unticked to follow the courses you&apos;ve studied):</div>
        <div className="grid-3">
          {tracks().map((t) => (
            <label key={t.slug} className="row" style={{ gap: 6, fontWeight: 400, color: "var(--text)" }}>
              <input type="checkbox" name="topics" value={t.slug} defaultChecked={user.digestTopics.includes(t.slug)} /> {t.title}
            </label>
          ))}
        </div>
      </SettingsForm>

      <section className="card card-pad stack">
        <div className="row between">
          <div>
            <h2>Appearance</h2>
            <p className="small muted">Light, dark, or follow your device. Shared with the other Capto apps on this browser.</p>
          </div>
          <ThemeToggle />
        </div>
      </section>

      <section className="card card-pad stack">
        <div>
          <h2>My access</h2>
          <p className="small muted">
            Your <strong>{ctx.roleLabel}</strong> role at {org.name}. Ask an owner or admin if you need more.
          </p>
        </div>
        {groups.map((g) => (
          <div key={g.group}>
            <div className="section-title" style={{ marginBottom: 4 }}>
              {g.group}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {g.items.map((i) => (
                <li key={i.key} className="small">
                  {i.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {ctx.platformRole && (
          <div>
            <div className="section-title" style={{ marginBottom: 4 }}>
              Platform · {PLATFORM_ROLES[ctx.platformRole].label}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {PLATFORM_ROLES[ctx.platformRole].permissions.map((p) => (
                <li key={p} className="small">
                  {PLATFORM_PERMISSIONS[p].label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
