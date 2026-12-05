import "server-only";

import { SignJWT, jwtVerify } from "jose";

const encoder = new TextEncoder();

const SESSION_ID_CLAIM = "sid";

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "JWT_SECRET is not set. Add it to .env (see .env.example).",
    );
  }
  return encoder.encode(secret);
}

export function tokenLifetimeSeconds(): number {
  const raw = process.env.JWT_EXPIRES_IN_SECONDS;
  const parsed = Number(raw);

  if (!raw || !Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(
      "JWT_EXPIRES_IN_SECONDS must be a positive integer (e.g. 86400).",
    );
  }

  return parsed;
}

export type SessionPayload = {
  userId: number;
  sessionId: string;
};

export async function signSessionToken(
  userId: number,
  sessionId: string,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);

  return new SignJWT({ [SESSION_ID_CLAIM]: sessionId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt(now)
    .setExpirationTime(now + tokenLifetimeSeconds())
    .sign(getSecret());
}

export async function verifySessionToken(
  token: string,
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
    });

    const userId = Number(payload.sub);
    if (!Number.isInteger(userId) || userId <= 0) return null;

    const sessionId = payload[SESSION_ID_CLAIM];
    if (typeof sessionId !== "string" || sessionId.length === 0) return null;

    return { userId, sessionId };
  } catch {
    return null;
  }
}
