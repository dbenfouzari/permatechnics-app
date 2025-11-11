/**
 * VarietyId module - Value Object for Variety identifiers
 *
 * This module provides a type-safe wrapper around UUID for variety IDs.
 * VarietyId ensures all variety identifiers are valid UUIDs with domain-specific type safety.
 *
 * @example
 * // Create from existing UUID string (with validation)
 * const result = VarietyId.create("550e8400-e29b-41d4-a716-446655440000");
 * if (Result.isSuccess(result)) {
 *   const varietyId = Result.unwrap(result);
 * }
 *
 * // Create from UUID instance
 * const uuid = UUID.generate();
 * const varietyId = VarietyId.fromUUID(uuid);
 */

import { EntityId } from "@/libs/domain/EntityId";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { UUID } from "@/libs/std/UUID";

/**
 * Error thrown when a string is not a valid UUID for VarietyId
 */
export class InvalidVarietyIdError extends TaggedError("InvalidVarietyId")<{
  providedValue: string;
}> {}

/**
 * VarietyId value object
 *
 * Represents a validated variety identifier wrapping a UUID.
 * This provides domain-specific type safety for variety IDs.
 *
 * Note: This class does NOT provide a `generate()` method.
 * ID generation should be handled by the application layer (use cases)
 * using an injected IdGenerator, following the Dependency Inversion Principle.
 *
 * @example
 * const result = VarietyId.create("550e8400-e29b-41d4-a716-446655440000");
 * if (Result.isSuccess(result)) {
 *   const varietyId = Result.unwrap(result);
 *   console.log(varietyId.toString());
 * }
 */
export class VarietyId extends EntityId<"VarietyId"> {
  readonly _tag = "VarietyId" as const;

  /**
   * Creates a VarietyId from a UUID string with validation
   *
   * @param value - The UUID string to validate and convert
   * @returns Result with either a VarietyId or an InvalidVarietyIdError
   *
   * @example
   * const result = VarietyId.create("550e8400-e29b-41d4-a716-446655440000");
   * if (Result.isSuccess(result)) {
   *   const varietyId = Result.unwrap(result);
   * }
   */
  static create(value: string): Result.Result<VarietyId, InvalidVarietyIdError> {
    return pipe(
      UUID.create(value),
      Result.mapError(() => new InvalidVarietyIdError({ providedValue: value })),
      Result.map((uuid) => new VarietyId(uuid))
    );
  }

  /**
   * Creates a VarietyId from an existing UUID instance
   *
   * @param uuid - The UUID instance to wrap
   * @returns A new VarietyId instance
   *
   * @example
   * const uuid = UUID.generate();
   * const varietyId = VarietyId.fromUUID(uuid);
   */
  static fromUUID(uuid: UUID): VarietyId {
    return new VarietyId(uuid);
  }
}
