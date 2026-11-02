import { LEGAL_VERSION } from "@/content/legal/config";

/** Whether someone must accept the current Terms and Privacy Notice (never accepted, or accepted an older version). */
export const needsConsent = (acceptedVersion: string | null | undefined): boolean => acceptedVersion !== LEGAL_VERSION;

/** The checkbox on sign-up forms posts "on" when ticked. */
export const acceptedTerms = (formData: FormData): boolean => formData.get("acceptTerms") === "on";

export const TERMS_REQUIRED_MESSAGE = "Please tick the box to accept the Terms of Use and confirm you have read the Privacy Notice.";
