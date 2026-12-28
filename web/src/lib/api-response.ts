import { NextResponse } from "next/server";
import { AppError } from "@/lib/errors";
import type { ApiErrorResponse } from "@/types/dto";

export function jsonError(error: unknown): NextResponse<ApiErrorResponse> {
  if (error instanceof AppError) {
    return NextResponse.json(
      {
        error: error.message,
        code: error.code,
        ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
      },
      { status: error.statusCode }
    );
  }

  console.error("[API Error]", error);
  return NextResponse.json(
    {
      error: "An unexpected server error occurred.",
      code: "INTERNAL_ERROR",
    },
    { status: 500 }
  );
}
