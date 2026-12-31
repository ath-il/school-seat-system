import { z } from "zod";

const numericIdString = z
  .string()
  .trim()
  .regex(/^\d+$/, "Please select a valid item.");

export const isoDateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format.")
  .refine((val) => {
    const [y, m, d] = val.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return (
      dt.getUTCFullYear() === y &&
      dt.getUTCMonth() === m - 1 &&
      dt.getUTCDate() === d
    );
  }, "Please enter a valid calendar date.");

export const time24Schema = z
  .string()
  .trim()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Time must be in HH:MM (24-hour) format.");

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required.").max(150),
  password: z.string().min(1, "Password is required."),
});

export const schoolClassSchema = z.object({
  className: z
    .string()
    .trim()
    .min(1, "Class name is required.")
    .max(20, "Class name must be 20 characters or fewer."),
  section: z
    .string()
    .trim()
    .min(1, "Section is required.")
    .max(10, "Section must be 10 characters or fewer."),
});

export const studentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Student name is required.")
    .max(100, "Student name must be 100 characters or fewer."),
  rollNumber: z
    .string()
    .trim()
    .min(1, "Roll number is required.")
    .max(20, "Roll number must be 20 characters or fewer."),
  schoolClassId: numericIdString,
});

export const quickStudentSchema = z.object({
  rollNumber: z
    .string()
    .trim()
    .min(1, "Roll number is required.")
    .max(20, "Roll number must be 20 characters or fewer."),
  schoolClassId: numericIdString,
});

export const quickStudentBulkSchema = z.object({
  entries: z
    .array(quickStudentSchema)
    .min(1, "Please provide at least one student entry.")
    .max(500, "Cannot import more than 500 students in a single batch."),
});

export const roomSchema = z.object({
  roomName: z
    .string()
    .trim()
    .min(1, "Room name is required.")
    .max(50, "Room name must be 50 characters or fewer."),
});

export const benchSchema = z.object({
  roomId: numericIdString,
  benchNumber: z.coerce
    .number()
    .int("Bench number must be a whole number.")
    .min(1, "Bench number must be at least 1."),
  capacity: z.coerce
    .number()
    .int("Capacity must be a whole number.")
    .min(1, "Bench capacity must be between 1 and 3.")
    .max(3, "Bench capacity must be between 1 and 3."),
});

export const bulkBenchSchema = z.object({
  roomId: numericIdString,
  benchNumbers: z
    .array(
      z.coerce
        .number()
        .int("Bench number must be a whole number.")
        .min(1, "Bench number must be at least 1.")
    )
    .min(1, "Please provide at least one bench number.")
    .max(200, "Cannot create more than 200 benches in a single batch."),
  capacity: z.coerce
    .number()
    .int("Capacity must be a whole number.")
    .min(1, "Bench capacity must be between 1 and 3.")
    .max(3, "Bench capacity must be between 1 and 3."),
});

export const examSchema = z
  .object({
    subject: z
      .string()
      .trim()
      .min(1, "Subject is required.")
      .max(100, "Subject must be 100 characters or fewer."),
    examDate: isoDateSchema,
    startTime: time24Schema,
    endTime: time24Schema,
    session: z
      .string()
      .trim()
      .max(50, "Session must be 50 characters or fewer.")
      .optional()
      .nullable(),
    classIds: z.array(numericIdString).optional(),
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "End time must be later than start time.",
    path: ["endTime"],
  });

export const examClassesSchema = z.object({
  classIds: z.array(numericIdString),
});

export const bulkRegistrationSchema = z.object({
  studentIds: z
    .array(numericIdString)
    .min(1, "Please select at least one student to register."),
});

export const allocationRequestSchema = z.object({
  roomIds: z.array(numericIdString).optional(),
});

export const allocationConfirmSchema = z.object({
  replaceExisting: z.boolean().optional(),
  roomIds: z.array(numericIdString).optional(),
  assignments: z
    .array(
      z.object({
        studentId: numericIdString,
        benchId: numericIdString,
        seatNumber: z.coerce.number().int().min(1).max(3),
      })
    )
    .min(1, "At least one assignment is required."),
});

export const benchOverrideSchema = z.object({
  benchId: numericIdString,
  overrideCapacity: z.coerce
    .number()
    .int("Override capacity must be a whole number.")
    .min(1, "Override capacity must be between 1 and 3.")
    .max(3, "Override capacity must be between 1 and 3."),
});

export function extractFieldErrors(error: z.ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? String(issue.path[0]) : "_form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = [];
    }
    fieldErrors[key].push(issue.message);
  }
  return fieldErrors;
}

export function isValidIsoDate(raw: string): boolean {
  return isoDateSchema.safeParse(raw).success;
}
