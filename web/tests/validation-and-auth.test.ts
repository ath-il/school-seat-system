import crypto from "crypto";
import { describe, expect, it } from "vitest";
import { verifyDjangoPassword } from "@/server/auth/django-password";
import {
  compareNaturalRoll,
  formatDbDate,
  formatDbTime,
  parseDbDate,
  parseDbTime,
} from "@/lib/serialize";
import {
  benchSchema,
  bulkRegistrationSchema,
  examSchema,
  roomSchema,
  schoolClassSchema,
  studentSchema,
} from "@/lib/validation/schemas";

function makeDjangoHash(password: string, salt = "testSalt1234", iterations = 1000): string {
  const hash = crypto.pbkdf2Sync(password, salt, iterations, 32, "sha256").toString("base64");
  return `pbkdf2_sha256$${iterations}$${salt}$${hash}`;
}

describe("Django PBKDF2 password verification", () => {
  it("verifies valid Django pbkdf2_sha256 hash", () => {
    const encoded = makeDjangoHash("MySecret!123");
    expect(verifyDjangoPassword("MySecret!123", encoded)).toBe(true);
  });

  it("rejects wrong password and malformed hashes", () => {
    const encoded = makeDjangoHash("MySecret!123");
    expect(verifyDjangoPassword("WrongPass", encoded)).toBe(false);
    expect(verifyDjangoPassword("MySecret!123", "")).toBe(false);
    expect(verifyDjangoPassword("MySecret!123", "argon2$bad$hash$here")).toBe(false);
    expect(verifyDjangoPassword("MySecret!123", "pbkdf2_sha256$abc$salt$hash")).toBe(false);
  });
});

describe("Serialization helpers (UTC-safe dates & natural roll sort)", () => {
  it("round-trips DATE without timezone drift", () => {
    const dt = parseDbDate("2026-12-30");
    expect(formatDbDate(dt)).toBe("2026-12-30");
  });

  it("round-trips TIME without timezone drift", () => {
    const dt = parseDbTime("09:30");
    expect(formatDbTime(dt)).toBe("09:30");
  });

  it("sorts roll numbers naturally (2 before 10)", () => {
    const rolls = ["10", "2", "1", "A10", "A2"];
    rolls.sort(compareNaturalRoll);
    expect(rolls).toEqual(["1", "2", "10", "A2", "A10"]);
  });
});

describe("Zod validation schemas", () => {
  it("trims SchoolClass fields and rejects empty values", () => {
    expect(schoolClassSchema.parse({ className: "  10 ", section: " A " })).toEqual({
      className: "10",
      section: "A",
    });
    expect(schoolClassSchema.safeParse({ className: "   ", section: "A" }).success).toBe(false);
  });

  it("validates Student fields", () => {
    expect(
      studentSchema.safeParse({ name: "Ali", rollNumber: "1", schoolClassId: "3" }).success
    ).toBe(true);
    expect(
      studentSchema.safeParse({ name: "Ali", rollNumber: "1", schoolClassId: "abc" }).success
    ).toBe(false);
  });

  it("validates Room fields", () => {
    expect(roomSchema.parse({ roomName: " Hall A " }).roomName).toBe("Hall A");
    expect(roomSchema.safeParse({ roomName: "" }).success).toBe(false);
  });

  it("enforces benchNumber >= 1 and capacity 1..3", () => {
    expect(benchSchema.safeParse({ roomId: "1", benchNumber: 0, capacity: 2 }).success).toBe(false);
    expect(benchSchema.safeParse({ roomId: "1", benchNumber: 1, capacity: 0 }).success).toBe(false);
    expect(benchSchema.safeParse({ roomId: "1", benchNumber: 1, capacity: 4 }).success).toBe(false);
    expect(benchSchema.safeParse({ roomId: "1", benchNumber: 1, capacity: 3 }).success).toBe(true);
  });

  it("enforces exam endTime > startTime and valid calendar dates", () => {
    expect(
      examSchema.safeParse({
        subject: "Science",
        examDate: "2026-12-30",
        startTime: "11:00",
        endTime: "10:00",
      }).success
    ).toBe(false);
    expect(
      examSchema.safeParse({
        subject: "Science",
        examDate: "2026-02-31",
        startTime: "09:00",
        endTime: "11:00",
      }).success
    ).toBe(false);
    expect(
      examSchema.safeParse({
        subject: "Science",
        examDate: "2026-12-30",
        startTime: "09:00",
        endTime: "11:00",
      }).success
    ).toBe(true);
  });

  it("rejects empty bulk registration", () => {
    expect(bulkRegistrationSchema.safeParse({ studentIds: [] }).success).toBe(false);
    expect(bulkRegistrationSchema.safeParse({ studentIds: ["1", "2"] }).success).toBe(true);
  });
});
