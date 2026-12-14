import crypto from "node:crypto";

// Single shared-password admin auth. No user table: the whole app has one
// admin account, gated by ADMIN_PASSWORD. Sessions are a signed, expiring
// token stored in an httpOnly cookie -- verified with an HMAC (ADMIN_SESSION_SECRET)
// so a client can't forge or extend a session without the server secret.

export const ADMIN_COOKIE_NAME = "danza_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not set. Add it to .env (see .env.example).");
  }
  return secret;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

/** Builds a new signed session token: `<expiresAtMs>.<hmac>`. */
export function createSessionToken(): string {
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = String(expiresAt);
  return `${payload}.${sign(payload)}`;
}

/** Verifies a session token's HMAC signature (constant-time) and expiry. */
export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;

  const separatorIndex = token.lastIndexOf(".");
  if (separatorIndex === -1) return false;

  const payload = token.slice(0, separatorIndex);
  const signature = token.slice(separatorIndex + 1);
  if (!payload || !signature) return false;

  const expectedSignature = sign(payload);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (signatureBuffer.length !== expectedBuffer.length) return false;
  if (!crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) return false;

  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  return true;
}

/** Constant-time comparison of a submitted password against ADMIN_PASSWORD. */
export function verifyPassword(candidate: string): boolean {
  const actual = process.env.ADMIN_PASSWORD ?? "";
  if (actual.length === 0) return false;

  const candidateBuffer = Buffer.from(candidate);
  const actualBuffer = Buffer.from(actual);

  // Always run a timingSafeEqual comparison of matching-length buffers so a
  // length mismatch doesn't short-circuit into a faster, observable path.
  if (candidateBuffer.length !== actualBuffer.length) {
    crypto.timingSafeEqual(actualBuffer, actualBuffer);
    return false;
  }

  return crypto.timingSafeEqual(candidateBuffer, actualBuffer);
}

export const SESSION_COOKIE_MAX_AGE_SECONDS = SESSION_TTL_SECONDS;
