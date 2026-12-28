export const SEAT_LABELS: Record<number, string> = {
  1: "Left",
  2: "Middle",
  3: "Right",
};

export const ALL_SEAT_NUMBERS = [1, 2, 3] as const;

export function seatPositionsLabel(capacity: number): string {
  if (capacity === 1) return "Left";
  if (capacity === 2) return "Left, Middle";
  return "Left, Middle, Right";
}

export function idToString(id: bigint | number | string): string {
  return id.toString();
}

export function parseBigIntId(raw: string, label = "ID"): bigint | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  try {
    const val = BigInt(trimmed);
    return val > BigInt(0) ? val : null;
  } catch {
    void label;
    return null;
  }
}

/**
 * Format a PostgreSQL DATE value returned by Prisma without local timezone shift.
 * Prisma returns @db.Date as a Date set to 00:00:00 UTC.
 */
export function formatDbDate(value: Date | string): string {
  if (typeof value === "string") {
    const match = /^(\d{4}-\d{2}-\d{2})/.exec(value);
    if (match) return match[1];
  }
  const d = value instanceof Date ? value : new Date(value);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Format a PostgreSQL TIME value returned by Prisma as HH:mm (24-hour, UTC-safe).
 */
export function formatDbTime(value: Date | string): string {
  if (typeof value === "string") {
    const match = /(\d{2}:\d{2})/.exec(value);
    if (match) return match[1];
  }
  const d = value instanceof Date ? value : new Date(value);
  const hours = String(d.getUTCHours()).padStart(2, "0");
  const minutes = String(d.getUTCMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

/**
 * Parse a YYYY-MM-DD string into a UTC midnight Date suitable for Prisma @db.Date.
 */
export function parseDbDate(dateStr: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) {
    throw new Error(`Invalid date string: ${dateStr}`);
  }
  const [, y, m, d] = match;
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
}

/**
 * Parse an HH:mm (or HH:mm:ss) string into a UTC epoch Date suitable for Prisma @db.Time.
 */
export function parseDbTime(timeStr: string): Date {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(timeStr.trim());
  if (!match) {
    throw new Error(`Invalid time string: ${timeStr}`);
  }
  const [, h, m, s = "00"] = match;
  return new Date(Date.UTC(1970, 0, 1, Number(h), Number(m), Number(s)));
}

/**
 * Compare two roll numbers naturally (so "2" comes before "10").
 * Mirrors Django's core.services.allocation.natural_roll_key.
 */
export function compareNaturalRoll(a: string, b: string): number {
  const partsA = a.trim().split(/(\d+)/);
  const partsB = b.trim().split(/(\d+)/);
  const len = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < len; i++) {
    const pa = partsA[i] ?? "";
    const pb = partsB[i] ?? "";
    if (pa === pb) continue;

    const na = /^\d+$/.test(pa);
    const nb = /^\d+$/.test(pb);
    if (na && nb) {
      const diff = Number(pa) - Number(pb);
      if (diff !== 0) return diff;
    } else {
      const cmp = pa.toLowerCase().localeCompare(pb.toLowerCase());
      if (cmp !== 0) return cmp;
    }
  }
  return 0;
}

export function slugifyFilename(value: string): string {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "export";
}
