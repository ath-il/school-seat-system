import { describe, expect, it, vi } from "vitest";
import { jsonError } from "@/lib/api-response";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  ProtectedDeleteError,
  UnauthorizedError,
  ValidationError,
} from "@/lib/errors";

vi.mock("next-auth", () => ({
  getServerSession: vi.fn(),
}));

import { getServerSession } from "next-auth";
import { requireApiAdmin } from "@/server/auth/guards";
import * as generateRoute from "@/app/api/exams/[id]/allocations/generate/route";
import * as regenerateRoute from "@/app/api/exams/[id]/allocations/regenerate/route";
import * as clearRoute from "@/app/api/exams/[id]/allocations/clear/route";
import * as removeRegRoute from "@/app/api/exams/[id]/registrations/[registrationId]/route";

describe("API authorization guards", () => {
  it("throws 401 when unauthenticated", async () => {
    vi.mocked(getServerSession).mockResolvedValueOnce(null);
    await expect(requireApiAdmin()).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it("throws 403 when user is neither staff nor superuser", async () => {
    vi.mocked(getServerSession).mockResolvedValueOnce({
      user: {
        id: "2",
        username: "student1",
        name: "Student",
        email: "s@example.com",
        isStaff: false,
        isSuperuser: false,
      },
      expires: "2099-01-01",
    });
    await expect(requireApiAdmin()).rejects.toBeInstanceOf(ForbiddenError);
  });

  it("allows staff and superuser sessions", async () => {
    vi.mocked(getServerSession).mockResolvedValueOnce({
      user: {
        id: "1",
        username: "athil",
        name: "Athil",
        email: "a@example.com",
        isStaff: true,
        isSuperuser: true,
      },
      expires: "2099-01-01",
    });
    const session = await requireApiAdmin();
    expect(session.user.username).toBe("athil");
  });
});

describe("HTTP method safety on mutating routes", () => {
  it("does not expose GET on POST/DELETE-only mutation endpoints", () => {
    expect("POST" in generateRoute).toBe(true);
    expect("GET" in generateRoute).toBe(false);

    expect("POST" in regenerateRoute).toBe(true);
    expect("GET" in regenerateRoute).toBe(false);

    expect("POST" in clearRoute).toBe(true);
    expect("GET" in clearRoute).toBe(false);

    expect("DELETE" in removeRegRoute).toBe(true);
    expect("GET" in removeRegRoute).toBe(false);
  });
});

describe("Standard API error mapping", () => {
  it("maps domain errors to accurate HTTP status codes", async () => {
    expect(jsonError(new ValidationError("Bad input")).status).toBe(400);
    expect(jsonError(new UnauthorizedError()).status).toBe(401);
    expect(jsonError(new ForbiddenError()).status).toBe(403);
    expect(jsonError(new NotFoundError("Missing")).status).toBe(404);
    expect(jsonError(new ConflictError("Dup")).status).toBe(409);
    expect(jsonError(new ProtectedDeleteError("Protected")).status).toBe(409);

    const payload = await jsonError(
      new ValidationError("Invalid", { subject: ["Required"] })
    ).json();
    expect(payload).toEqual({
      error: "Invalid",
      code: "VALIDATION_ERROR",
      fieldErrors: { subject: ["Required"] },
    });
  });
});
