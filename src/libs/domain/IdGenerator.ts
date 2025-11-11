/**
 * Interface for generating unique identifiers.
 *
 * This abstraction allows the domain layer to remain independent
 * of specific ID generation strategies (UUID v7, ULID, CUID, etc.).
 *
 * Implementations should be provided by the infrastructure layer
 * and injected into use cases through dependency injection.
 *
 * @example
 * ```typescript
 * // Production implementation
 * class UuidV7Generator implements IdGenerator {
 *   generate(): string {
 *     return uuidv7();
 *   }
 * }
 *
 * // Test implementation
 * class TestIdGenerator implements IdGenerator {
 *   private counter = 0;
 *   generate(): string {
 *     return `test-id-${++this.counter}`;
 *   }
 * }
 * ```
 */
export interface IdGenerator {
  /**
   * Generates a new unique identifier as a string.
   *
   * @returns A unique identifier string
   */
  generate(): string;
}
