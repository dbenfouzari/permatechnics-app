/**
 * CropId module - Value Object for Crop identifiers
 *
 * This module provides a type-safe wrapper around UUID for crop IDs.
 * CropId ensures all crop identifiers are valid UUIDs with domain-specific type safety.
 *
 * @example
 * // Create from existing UUID string (with validation)
 * const result = CropId.create("550e8400-e29b-41d4-a716-446655440000");
 * if (Result.isSuccess(result)) {
 *   const cropId = Result.unwrap(result);
 * }
 *
 * // Create from UUID instance
 * const uuid = UUID.generate();
 * const cropId = CropId.fromUUID(uuid);
 */

import { EntityId } from "@/libs/domain/EntityId";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { UUID } from "@/libs/std/UUID";

/**
 * Error thrown when a string is not a valid UUID for CropId
 */
export class InvalidCropIdError extends TaggedError("InvalidCropId")<{
  providedValue: string;
}> {}

/**
 * CropId value object
 *
 * Represents a validated crop identifier wrapping a UUID.
 * This provides domain-specific type safety for crop IDs.
 *
 * Note: This class does NOT provide a `generate()` method.
 * ID generation should be handled by the application layer (use cases)
 * using an injected IdGenerator, following the Dependency Inversion Principle.
 *
 * @example
 * const result = CropId.create("550e8400-e29b-41d4-a716-446655440000");
 * if (Result.isSuccess(result)) {
 *   const cropId = Result.unwrap(result);
 *   console.log(cropId.toString());
 * }
 */
export class CropId extends EntityId<"CropId"> {
  readonly _tag = "CropId" as const;

  /**
   * Creates a CropId from a UUID string with validation
   *
   * @param value - The UUID string to validate and convert
   * @returns Result with either a CropId or an InvalidCropIdError
   *
   * @example
   * const result = CropId.create("550e8400-e29b-41d4-a716-446655440000");
   * if (Result.isSuccess(result)) {
   *   const cropId = Result.unwrap(result);
   * }
   */
  static create(value: string): Result.Result<CropId, InvalidCropIdError> {
    return pipe(
      UUID.create(value),
      Result.mapError(() => new InvalidCropIdError({ providedValue: value })),
      Result.map((uuid) => new CropId(uuid))
    );
  }

  /**
   * Creates a CropId from an existing UUID instance
   *
   * @param uuid - The UUID instance to wrap
   * @returns A new CropId instance
   *
   * @example
   * const uuid = UUID.generate();
   * const cropId = CropId.fromUUID(uuid);
   */
  static fromUUID(uuid: UUID): CropId {
    return new CropId(uuid);
  }
}
