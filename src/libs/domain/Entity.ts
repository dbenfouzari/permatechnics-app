/**
 * Entity module - Base class for domain entities
 *
 * This module provides an abstract base class for all domain entities following
 * Domain-Driven Design (DDD) principles.
 *
 * Entities are distinguished by their identity (ID) rather than their attributes.
 * Two entities with the same ID are considered the same entity, even if their
 * other attributes differ.
 *
 * @example
 * ```typescript
 * export class Crop extends Entity<CropId> {
 *   private readonly _name: CropName;
 *
 *   private constructor(id: CropId, name: CropName) {
 *     super(id);
 *     this._name = name;
 *   }
 *
 *   static create(props: { id: string; name: string }): Result<Crop, Error> {
 *     return pipe(
 *       Result.combine([
 *         CropId.create(props.id),
 *         CropName.create(props.name)
 *       ]),
 *       Result.map(([id, name]) => new Crop(id, name))
 *     );
 *   }
 *
 *   toJSON(): { id: string; name: string } {
 *     return {
 *       id: this.id.toString(),
 *       name: this._name.value
 *     };
 *   }
 * }
 * ```
 */

import type { EntityId } from "./EntityId";

/**
 * Base class for domain entities
 *
 * An entity is a domain object that has a unique identity that persists
 * over time and across different representations.
 *
 * Key principles:
 * - Entities are identified by their ID, not their attributes
 * - Entities are mutable (but use immutable update patterns)
 * - Entity equality is based on ID equality
 * - Entities contain business logic and behavior
 *
 * Subclasses must:
 * - Call super(id) in their constructor
 * - Implement the abstract `toJSON()` method
 * - Use static factory methods for creation with validation
 * - Keep constructors private to enforce validation
 *
 * Note: There is NO public `validate()` method. Entities are ALWAYS valid
 * after construction. Validation happens in static factory methods.
 *
 * @template ID - The type of the entity's identifier (must extend EntityId)
 */
export abstract class Entity<ID extends EntityId<string>> {
  /**
   * The unique identifier for this entity
   *
   * This is the only attribute that defines entity identity.
   * Two entities with the same ID are considered the same entity.
   */
  readonly id: ID;

  /**
   * Protected constructor - use static factory methods to create instances
   *
   * Constructors should be private or protected in subclasses to ensure
   * all entities are created through validated factory methods.
   *
   * @param id - The unique identifier for this entity
   */
  protected constructor(id: ID) {
    this.id = id;
  }

  /**
   * Checks if this entity is the same as another entity
   *
   * Entity equality is based solely on ID equality.
   * Two entities with the same ID are considered the same entity,
   * even if their other attributes differ.
   *
   * @param other - The entity to compare with
   * @returns True if the entities have the same ID
   *
   * @example
   * ```typescript
   * const crop1 = Crop.create({ id: "123", name: "Tomate" });
   * const crop2 = Crop.create({ id: "123", name: "Carotte" });
   * const crop3 = Crop.create({ id: "456", name: "Tomate" });
   *
   * console.log(crop1.equals(crop2)); // true (same ID)
   * console.log(crop1.equals(crop3)); // false (different ID)
   * ```
   */
  equals(other: Entity<ID>): boolean {
    return this.id.equals(other.id);
  }

  /**
   * Serializes the entity to a plain object
   *
   * This method must be implemented by subclasses to define how
   * the entity should be serialized for persistence, API responses,
   * or other external representations.
   *
   * @returns A plain object representation of the entity
   *
   * @example
   * ```typescript
   * toJSON(): { id: string; name: string; createdAt: string } {
   *   return {
   *     id: this.id.toString(),
   *     name: this._name.value,
   *     createdAt: this._createdAt.toISOString()
   *   };
   * }
   * ```
   */
  abstract toJSON(): Record<string, unknown>;

  /**
   * Custom inspect implementation for better debugging in Node.js
   *
   * Provides a readable string representation when logging entities.
   *
   * @returns A readable string representation for debugging
   */
  [Symbol.for("nodejs.util.inspect.custom")](): string {
    return `${this.constructor.name}(${this.id.toString()})`;
  }
}
