import "server-only";
import bcrypt from "bcryptjs";

const COST = 12;

export const hashPassword = (plain: string) => bcrypt.hash(plain, COST);
export const verifyPassword = (plain: string, hash: string) => bcrypt.compare(plain, hash);

let dummyHash: Promise<string> | undefined;

/**
 * Sign-in check that takes the same time whether or not the account exists. With no stored hash it still does a full
 * bcrypt comparison (against a throwaway hash of the same cost) and answers false, so response time can't be used to
 * discover which email addresses have accounts.
 */
export async function verifyPasswordOrDummy(plain: string, hash: string | undefined): Promise<boolean> {
  if (hash) return bcrypt.compare(plain, hash);
  dummyHash ??= bcrypt.hash("not-a-real-account-password", COST);
  await bcrypt.compare(plain, await dummyHash);
  return false;
}
