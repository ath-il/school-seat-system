export type AppErrorCode =
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "CONFLICT"
  | "PROTECTED_RESOURCE"
  | "ALLOCATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: AppErrorCode;
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(
    message: string,
    options: {
      statusCode?: number;
      code?: AppErrorCode;
      fieldErrors?: Record<string, string[]>;
    } = {}
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = options.statusCode ?? 400;
    this.code = options.code ?? "VALIDATION_ERROR";
    this.fieldErrors = options.fieldErrors;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, fieldErrors?: Record<string, string[]>) {
    super(message, { statusCode: 400, code: "VALIDATION_ERROR", fieldErrors });
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, { statusCode: 404, code: "NOT_FOUND" });
  }
}

export class ConflictError extends AppError {
  constructor(message: string, fieldErrors?: Record<string, string[]>) {
    super(message, { statusCode: 409, code: "CONFLICT", fieldErrors });
  }
}

export class ProtectedDeleteError extends AppError {
  constructor(message: string) {
    super(message, { statusCode: 409, code: "PROTECTED_RESOURCE" });
  }
}

export class AllocationError extends AppError {
  constructor(message: string) {
    super(message, { statusCode: 400, code: "ALLOCATION_ERROR" });
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Authentication required.") {
    super(message, { statusCode: 401, code: "UNAUTHORIZED" });
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Administrator permission required.") {
    super(message, { statusCode: 403, code: "FORBIDDEN" });
  }
}

export function isPrismaErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === code
  );
}
