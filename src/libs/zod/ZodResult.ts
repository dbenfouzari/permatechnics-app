import type { z } from "zod";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";

/**
 * Generic error thrown when Zod schema validation fails
 */
export class ZodValidationError extends TaggedError("ZodValidation")<{
  message: string;
  issues: Array<{ path: Array<string | number>; message: string }>;
}> {}

/**
 * Parses input against a Zod schema and returns a Result.
 *
 * @param schema - The Zod schema to validate against
 * @param input - The input to validate
 * @returns Result with either the validated output or ZodValidationError
 *
 * @example
 * const EmailSchema = z.string().email();
 * const result = parseWithSchema(EmailSchema, "test@example.com");
 * // Result<string, ZodValidationError>
 */
export function parseWithSchema<Output = unknown, Input = unknown>(
  schema: z.ZodType<Output>,
  input: Input
): Result.Result<Output, ZodValidationError>;

/**
 * Parses input against a Zod schema and returns a Result with a custom error factory.
 *
 * @param schema - The Zod schema to validate against
 * @param input - The input to validate
 * @param createError - Function that creates a custom error from the validation message
 * @returns Result with either the validated output or a custom error
 *
 * @example
 * const CropNameSchema = z.string().min(2).max(100);
 * const result = parseWithSchema(
 *   CropNameSchema,
 *   "a",
 *   (msg) => new InvalidCropNameError({ message: msg })
 * );
 * // Result<string, InvalidCropNameError>
 */
export function parseWithSchema<Output = unknown, Input = unknown, E = never>(
  schema: z.ZodType<Output>,
  input: Input,
  createError: (message: string) => E
): Result.Result<Output, E>;

/**
 * Parses input against a Zod schema and returns a Result with a custom error instance.
 *
 * @param schema - The Zod schema to validate against
 * @param input - The input to validate
 * @param error - Custom error instance to return on validation failure
 * @returns Result with either the validated output or the custom error
 *
 * @example
 * const EmailSchema = z.string().email();
 * const result = parseWithSchema(
 *   EmailSchema,
 *   "invalid",
 *   new InvalidEmailError({ message: "Email is invalid" })
 * );
 * // Result<string, InvalidEmailError>
 */
export function parseWithSchema<Output = unknown, Input = unknown, E = never>(
  schema: z.ZodType<Output>,
  input: Input,
  error: E
): Result.Result<Output, E>;

// Implementation
export function parseWithSchema<Output = unknown, Input = unknown, E = never>(
  schema: z.ZodType<Output>,
  input: Input,
  errorOrFactory?: E | ((message: string) => E)
): Result.Result<Output, E | ZodValidationError> {
  const result = schema.safeParse(input);

  if (!result.success) {
    const errorMessage = result.error.issues[0].message;

    // No error provided - use default ZodValidationError
    if (errorOrFactory === undefined) {
      return Result.fail(
        new ZodValidationError({
          message: errorMessage,
          issues: result.error.issues.map((issue) => ({
            path: issue.path as Array<string | number>,
            message: issue.message,
          })),
        })
      ) as Result.Result<Output, E | ZodValidationError>;
    }

    // Error factory function provided
    if (typeof errorOrFactory === "function") {
      const factory = errorOrFactory as (message: string) => E;
      return Result.fail(factory(errorMessage));
    }

    // Error instance provided
    return Result.fail(errorOrFactory);
  }

  return Result.succeed(result.data as Output);
}
