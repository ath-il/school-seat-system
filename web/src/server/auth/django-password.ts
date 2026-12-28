import crypto from "crypto";

/**
 * Verifies a password against a Django-formatted PBKDF2-SHA256 hash stored in `auth_user.password`.
 *
 * Format: pbkdf2_sha256$<iterations>$<salt>$<base64_hash>
 *
 * Uses constant-time comparison (`crypto.timingSafeEqual`) to prevent timing attacks.
 */
export function verifyDjangoPassword(password: string, encoded: string): boolean {
  if (!password || !encoded) return false;

  const parts = encoded.split("$");
  if (parts.length !== 4) return false;

  const [algorithm, iterationsRaw, salt, expectedHashB64] = parts;
  if (algorithm !== "pbkdf2_sha256") return false;

  const iterations = Number.parseInt(iterationsRaw, 10);
  if (!Number.isFinite(iterations) || iterations < 1 || !salt || !expectedHashB64) {
    return false;
  }

  let expectedHash: Buffer;
  try {
    expectedHash = Buffer.from(expectedHashB64, "base64");
  } catch {
    return false;
  }
  if (expectedHash.length === 0) return false;

  const derived = crypto.pbkdf2Sync(
    password,
    salt,
    iterations,
    expectedHash.length,
    "sha256"
  );

  if (derived.length !== expectedHash.length) return false;
  return crypto.timingSafeEqual(derived, expectedHash);
}
