import { z } from "zod";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { parseWithSchema } from "@/libs/zod";

/**
 * Error thrown when a variety name is invalid
 */
export class InvalidVarietyNameError extends TaggedError("InvalidVarietyName")<{
  message: string;
}> {}

/**
 * Schema for variety name validation
 */
const VarietyNameSchema = z
  .string()
  .min(2, "Variety name must be at least 2 characters")
  .max(100, "Variety name cannot exceed 100 characters");

/**
 * VarietyName is a value object representing a validated variety name.
 *
 * Business rules:
 * - Must be between 2 and 100 characters
 * - Leading and trailing whitespace is trimmed
 * - Immutable once created
 *
 * Examples: "Tomate Coeur de Boeuf", "Carotte de Colmar", "Salade Batavia"
 */
export class VarietyName {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  /**
   * Gets the variety name value
   */
  getValue(): string {
    return this._value;
  }

  /**
   * Gets the variety name value (alias for getValue)
   */
  get value(): string {
    return this._value;
  }

  /**
   * Creates a new VarietyName from a string value
   * @param value - The variety name value
   * @returns Result with either the VarietyName or an error
   */
  static create(value: string): Result.Result<VarietyName, InvalidVarietyNameError> {
    return pipe(
      parseWithSchema(
        VarietyNameSchema,
        value,
        (message) => new InvalidVarietyNameError({ message })
      ),
      Result.map((validatedValue: string) => new VarietyName(validatedValue.trim()))
    );
  }

  /**
   * Checks if this variety name matches a search query (case-insensitive)
   */
  matches(query: string): boolean {
    return this._value.toLowerCase().includes(query.toLowerCase().trim());
  }

  /**
   * Checks if this variety name equals another
   */
  equals(other: VarietyName): boolean {
    return this._value === other._value;
  }

  /**
   * Returns the string representation of the variety name
   */
  toString(): string {
    return this._value;
  }
}
