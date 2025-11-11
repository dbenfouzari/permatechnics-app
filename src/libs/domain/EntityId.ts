/**
 * EntityId module - Base class for entity identifiers
 *
 * This module provides a generic base class for all entity IDs in the domain layer.
 * Entity IDs wrap UUIDs and provide domain-specific type safety.
 *
 * This abstraction eliminates code duplication across different entity ID types
 * (CropId, VarietyId, etc.) while maintaining type safety.
 *
 * @example
 * ```typescript
 * // Define a specific entity ID
 * export class InvalidCropIdError extends TaggedError("InvalidCropId")<{
 *   providedValue: string;
 * }> {}
 *
 * export class CropId extends EntityId<"CropId"> {
 *   readonly _tag = "CropId" as const;
 *
 *   static create(value: string): Result.Result<CropId, InvalidCropIdError> {
 *     return pipe(
 *       UUID.create(value),
 *       Result.mapError(() => new InvalidCropIdError({ providedValue: value })),
 *       Result.map(uuid => new CropId(uuid))
 *     );
 *   }
 *
 *   static fromUUID(uuid: UUID): CropId {
 *     return new CropId(uuid);
 *   }
 * }
 * ```
 */

import type { UUID } from "@/libs/std/UUID";

/**
 * Base class for entity identifiers
 *
 * This abstract class provides common functionality for all entity IDs:
 * - Wraps a UUID value object
 * - Provides equality comparison
 * - Provides string conversion
 * - Provides JSON serialization
 *
 * Subclasses must:
 * - Define a unique `_tag` property for type discrimination
 * - Implement static `create()` method for validation
 * - Implement static `fromUUID()` method for wrapping existing UUIDs
 *
 * Note: This class intentionally does NOT provide a `generate()` method.
 * ID generation should be handled by the application layer (use cases)
 * using an injected IdGenerator, following the Dependency Inversion Principle.
 *
 * @template Tag - The discriminator tag for the specific entity ID type
 */
export abstract class EntityId<Tag extends string> {
  /**
   * Discriminator tag for type-safe discrimination between entity ID types
   */
  abstract readonly _tag: Tag;

  /**
   * The wrapped UUID value object
   */
  protected readonly _value: UUID;

  /**
   * Protected constructor - use static factory methods to create instances
   *
   * @param value - The UUID to wrap
   */
  protected constructor(value: UUID) {
    this._value = value;
  }

  /**
   * Gets the internal UUID value object
   *
   * @returns The wrapped UUID
   *
   * @example
   * ```typescript
   * const cropId = CropId.fromUUID(UUID.generate());
   * const uuid: UUID = cropId.value;
   * ```
   */
  get value(): UUID {
    return this._value;
  }

  /**
   * Checks if two entity IDs are equal
   *
   * Comparison is based on the underlying UUID value.
   *
   * @param other - The entity ID to compare with
   * @returns True if the entity IDs have the same UUID value
   *
   * @example
   * ```typescript
   * const id1 = CropId.generate();
   * const id2 = CropId.generate();
   * console.log(id1.equals(id2)); // false
   *
   * const id3 = CropId.fromUUID(id1.value);
   * console.log(id1.equals(id3)); // true
   * ```
   */
  equals(other: EntityId<Tag>): boolean {
    return this._value.equals(other._value);
  }

  /**
   * Returns the string representation of the entity ID
   *
   * Delegates to the internal UUID's toString method.
   *
   * @returns The UUID as a string
   *
   * @example
   * ```typescript
   * const cropId = CropId.generate();
   * console.log(cropId.toString()); // "018e8f6a-73c0-7000-8000-0123456789ab"
   * ```
   */
  toString(): string {
    return this._value.toString();
  }

  /**
   * Serializes the entity ID to JSON
   *
   * Returns the UUID string for JSON serialization.
   *
   * @returns The UUID as a string for JSON serialization
   *
   * @example
   * ```typescript
   * const cropId = CropId.generate();
   * JSON.stringify({ id: cropId }); // { "id": "018e8f6a-..." }
   * ```
   */
  toJSON(): string {
    return this._value.toJSON();
  }

  /**
   * Custom inspect implementation for better debugging in Node.js
   *
   * @returns A readable string representation for debugging
   */
  [Symbol.for("nodejs.util.inspect.custom")](): string {
    return `${this._tag}(${this._value.toString()})`;
  }
}
