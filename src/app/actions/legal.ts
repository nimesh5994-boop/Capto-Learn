"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { users } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth/dal";
import { actorOf, audit } from "@/lib/audit";
import { LEGAL_VERSION } from "@/content/legal/config";
import { acceptedTerms, TERMS_REQUIRED_MESSAGE } from "@/lib/legal/consent";
import type { FormState } from "@/app/actions/auth";

/** Records that the signed-in person accepted the current Terms of Use and Privacy Notice. */
export async function acceptTerms(_: FormState, formData: FormData): Promise<FormState> {
  const ctx = await requireUser();
  if (!acceptedTerms(formData)) return { error: TERMS_REQUIRED_MESSAGE };
  const db = await getDb();
  await db.update(users).set({ termsVersion: LEGAL_VERSION, termsAcceptedAt: new Date() }).where(eq(users.id, ctx.user.id));
  await audit(actorOf(ctx), "terms.accepted", `Accepted the Terms of Use and Privacy Notice (version ${LEGAL_VERSION})`);
  redirect("/");
}
