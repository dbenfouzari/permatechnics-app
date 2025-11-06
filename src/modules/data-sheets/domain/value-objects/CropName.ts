import { z } from "zod";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { parseWithSchema } from "@/libs/zod";

/**
 * Error thrown when a crop name is invalid
 */
export class InvalidCropNameError extends TaggedError("InvalidCropName")<{
  message: string;
}> {}

/**
 * Schema for crop name validation
 */
const CropNameSchema = z
  .string()
  .min(2, "Crop name must be at least 2 characters")
  .max(100, "Crop name cannot exceed 100 characters");

/**
 * CropName is a value object representing a validated crop name.
 *
 * Business rules:
 * - Must be between 2 and 100 characters
 * - Leading and trailing whitespace is trimmed
 * - Immutable once created
 *
 * Examples: "Tomate", "Carotte", "Salade"
 */
export class CropName {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  /**
   * Gets the crop name value
   */
  getValue(): string {
    return this._value;
  }

  /**
   * Gets the crop name value (alias for getValue)
   */
  get value(): string {
    return this._value;
  }

  /**
   * Creates a new CropName from a string value
   * @param value - The crop name value
   * @returns Result with either the CropName or an error
   */
  static create(value: string): Result.Result<CropName, InvalidCropNameError> {
    return pipe(
      parseWithSchema(
        CropNameSchema,
        value,
        (message: string) => new InvalidCropNameError({ message })
      ),
      Result.map((validatedValue) => new CropName(validatedValue.trim()))
    );
  }

  /**
   * Checks if this crop name matches a search query (case-insensitive)
   */
  matches(query: string): boolean {
    return this._value.toLowerCase().includes(query.toLowerCase().trim());
  }

  /**
   * Checks if this crop name equals another
   */
  equals(other: CropName): boolean {
    return this._value === other._value;
  }

  /**
   * Returns the string representation of the crop name
   */
  toString(): string {
    return this._value;
  }
}
