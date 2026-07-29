import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import {
  findUserById,
  findUserByEmail,
  createUser,
} from "./db";
import type { UserRecord } from "./types";

const COOKIE = "pp_session";
const secret = new TextEncoder().encode(
  process.env.SESSION_SECRET || "dev-secret-change-me-please-32plus-characters-long"
);

export async function hashPassword(pw: string) {
  return bcrypt.hash(pw, 10);
}
export async function verifyPassword(pw: string, hash: string) {
  return bcrypt.compare(pw, hash);
}

export async function signSession(payload: { sub: string; email: string; plan: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
}

export async function verifySession(token?: string | null) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { sub: string; email: string; plan: string };
  } catch {
    return null;
  }
}

export async function getSession() {
  const token = cookies().get(COOKIE)?.value;
  return verifySession(token);
}

export async function getCurrentUser(): Promise<UserRecord | null> {
  const sess = await getSession();
  if (!sess?.sub) return null;
  return findUserById(sess.sub);
}

export function sessionCookieOpts() {
  return {
    name: COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  };
}

/* ── High-level auth actions (used by API routes) ── */
export async function registerWithEmail(email: string, password: string, name?: string) {
  const existing = await findUserByEmail(email);
  if (existing) return { error: "An account with that email already exists." };
  const user: UserRecord = {
    id: crypto.randomUUID(),
    email,
    name: name || email.split("@")[0],
    passwordHash: await hashPassword(password),
    plan: "free",
    analysesUsed: 0,
    usageMonth: new Date().toISOString().slice(0, 7),
    createdAt: new Date().toISOString(),
  };
  await createUser(user);
  return { user };
}

export async function loginWithEmail(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user || !user.passwordHash) return { error: "Invalid email or password." };
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return { error: "Invalid email or password." };
  return { user };
}
