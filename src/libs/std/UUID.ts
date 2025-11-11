/**
 * UUID module - Provides UUID v7 value object with validation
 *
 * This module ensures all UUIDs in the system are valid UUID v7 format.
 * UUIDs are wrapped in a value object for type safety and domain consistency.
 *
 * @example
 * // Generate a new UUID v7
 * const id = UUID.generate();
 *
 * // Create from existing string (with validation)
 * const result = UUID.create("550e8400-e29b-41d4-a716-446655440000");
 * if (Result.isSuccess(result)) {
 *   const uuid = Result.unwrap(result);
 *   console.log(uuid.toString());
 * }
 */

import { v7 as uuidv7, validate as validateUUID } from "uuid";
import { Result } from "./Result";
import { TaggedError } from "./TaggedError";

/**
 * Error thrown when a string is not a valid UUID
 */
export class InvalidUUIDError extends TaggedError("InvalidUUID")<{
  providedValue: string;
}> {}

/**
 * UUID v7 value object
 *
 * Represents a validated UUID v7. This is a value object following DDD principles:
 * - Immutable
 * - Self-validating
 * - Has a unique identity based on its value
 *
 * @example
 * const uuid1 = UUID.generate();
 * const uuid2 = UUID.generate();
 * console.log(uuid1.equals(uuid2)); // false
 */
export class UUID {
  readonly _tag = "UUID" as const;
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  /**
   * Gets the raw UUID string value
   */
  get value(): string {
    return this._value;
  }

  /**
   * Creates a UUID from a string with validation
   *
   * @param value - The string to validate and convert to UUID
   * @returns Result with either a UUID or an InvalidUUIDError
   *
   * @example
   * const result = UUID.create("550e8400-e29b-41d4-a716-446655440000");
   * if (Result.isSuccess(result)) {
   *   const uuid = Result.unwrap(result);
   * }
   */
  static create(value: string): Result.Result<UUID, InvalidUUIDError> {
    if (!validateUUID(value)) {
      return Result.fail(new InvalidUUIDError({ providedValue: value }));
    }
    return Result.succeed(new UUID(value));
  }

  /**
   * Generates a new UUID v7
   *
   * UUID v7 is time-ordered and suitable for use as database primary keys.
   *
   * @returns A new UUID v7 instance
   *
   * @example
   * const id = UUID.generate();
   * console.log(id.toString()); // "018e8f6a-73c0-7000-8000-0123456789ab"
   */
  static generate(): UUID {
    return new UUID(uuidv7());
  }

  /**
   * Checks if two UUIDs are equal
   *
   * @param other - The UUID to compare with
   * @returns True if the UUIDs have the same value
   *
   * @example
   * const uuid1 = UUID.generate();
   * const uuid2 = UUID.generate();
   * console.log(uuid1.equals(uuid2)); // false
   */
  equals(other: UUID): boolean {
    return this._value === other._value;
  }

  /**
   * Returns the string representation of the UUID
   *
   * @returns The UUID as a string
   *
   * @example
   * const uuid = UUID.generate();
   * console.log(uuid.toString()); // "018e8f6a-73c0-7000-8000-0123456789ab"
   */
  toString(): string {
    return this._value;
  }

  /**
   * Serializes the UUID to JSON
   *
   * @returns The UUID as a string for JSON serialization
   *
   * @example
   * const uuid = UUID.generate();
   * JSON.stringify({ id: uuid }); // { "id": "018e8f6a-..." }
   */
  toJSON(): string {
    return this._value;
  }
}
