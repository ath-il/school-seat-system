/**
 * Parses roll number lists and numeric ranges such as:
 * - "1-45" -> ["1", "2", ..., "45"]
 * - "01-05" -> ["01", "02", "03", "04", "05"]
 * - "1-10, 15, 20-22" -> ["1".."10", "15", "20".."22"]
 * - "A1\nA2, A3" -> ["A1", "A2", "A3"]
 */
export function expandRollRange(
  raw: string,
  maxItems = 500
): { values: string[]; error?: string } {
  const tokens = raw
    .split(/[\n,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    return { values: [] };
  }

  const values: string[] = [];
  for (const token of tokens) {
    const rangeMatch = /^(\d+)\s*-\s*(\d+)$/.exec(token);
    if (rangeMatch) {
      const startStr = rangeMatch[1];
      const endStr = rangeMatch[2];
      const start = Number(startStr);
      const end = Number(endStr);

      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end)) {
        return { values: [], error: `Invalid range '${token}'.` };
      }
      if (end < start) {
        return {
          values: [],
          error: `Invalid range '${token}': end must be greater than or equal to start.`,
        };
      }
      const count = end - start + 1;
      if (values.length + count > maxItems) {
        return {
          values: [],
          error: `Too many roll numbers (max ${maxItems} per batch).`,
        };
      }
      const padLen =
        startStr.length > 1 && startStr.startsWith("0") ? startStr.length : 0;
      for (let i = start; i <= end; i++) {
        values.push(padLen > 0 ? String(i).padStart(padLen, "0") : String(i));
      }
    } else {
      if (token.length > 20) {
        return {
          values: [],
          error: `Roll number '${token}' exceeds 20 characters.`,
        };
      }
      if (values.length + 1 > maxItems) {
        return {
          values: [],
          error: `Too many roll numbers (max ${maxItems} per batch).`,
        };
      }
      values.push(token);
    }
  }

  return { values };
}

/**
 * Parses bench numbers and numeric ranges such as:
 * - "5" -> [5]
 * - "1-10" -> [1, 2, ..., 10]
 * - "1-5, 8, 10-12" -> [1, 2, 3, 4, 5, 8, 10, 11, 12]
 */
export function expandBenchRange(
  raw: string,
  maxItems = 200
): { values: number[]; error?: string } {
  const tokens = raw
    .split(/[\n,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    return { values: [] };
  }

  const values: number[] = [];
  const seen = new Set<number>();

  for (const token of tokens) {
    const rangeMatch = /^(\d+)\s*-\s*(\d+)$/.exec(token);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (start < 1 || end < 1) {
        return {
          values: [],
          error: `Invalid bench range '${token}': bench numbers must start at 1.`,
        };
      }
      if (end < start) {
        return {
          values: [],
          error: `Invalid bench range '${token}': end must be greater than or equal to start.`,
        };
      }
      for (let i = start; i <= end; i++) {
        if (!seen.has(i)) {
          if (values.length + 1 > maxItems) {
            return {
              values: [],
              error: `Too many benches in one batch (max ${maxItems}).`,
            };
          }
          seen.add(i);
          values.push(i);
        }
      }
    } else if (/^\d+$/.test(token)) {
      const num = Number(token);
      if (num < 1) {
        return { values: [], error: "Bench numbers must be at least 1." };
      }
      if (!seen.has(num)) {
        if (values.length + 1 > maxItems) {
          return {
            values: [],
            error: `Too many benches in one batch (max ${maxItems}).`,
          };
        }
        seen.add(num);
        values.push(num);
      }
    } else {
      return {
        values: [],
        error: `Invalid bench input '${token}'. Use a number (e.g. 5) or range (e.g. 1-10).`,
      };
    }
  }

  return { values };
}
