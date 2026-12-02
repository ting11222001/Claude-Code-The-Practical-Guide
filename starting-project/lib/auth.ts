import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "./db";

export const auth = betterAuth({
  database: db,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  plugins: [nextCookies()], // must stay last
});

export type Session = typeof auth.$Infer.Session;
export type User = Session["user"];

/** Current session, or null. Deduped per request in Server Components. */
export const getSession = cache(async (): Promise<Session | null> =>
  auth.api.getSession({ headers: await headers() }),
);

/** Current user, or null if unauthenticated. */
export async function getCurrentUser(): Promise<User | null> {
  return (await getSession())?.user ?? null;
}

/** Guard for protected pages: returns the user or redirects to sign-in. */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/authenticate");
  return user;
}
