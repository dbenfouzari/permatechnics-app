import type { IdGenerator } from "@/libs/domain/IdGenerator";

/**
 * Test implementation of IdGenerator that generates deterministic IDs.
 *
 * This implementation is useful for testing purposes where you need
 * predictable, sequential IDs instead of random UUIDs.
 *
 * @example
 * ```typescript
 * const generator = new TestIdGenerator();
 *
 * generator.generate(); // => "test-id-1"
 * generator.generate(); // => "test-id-2"
 * generator.generate(); // => "test-id-3"
 *
 * generator.reset();
 * generator.generate(); // => "test-id-1"
 * ```
 */
export class TestIdGenerator implements IdGenerator {
  private counter = 0;

  /**
   * Generates a deterministic test ID in the format "test-id-N"
   * where N is an auto-incrementing counter.
   */
  generate(): string {
    return `test-id-${++this.counter}`;
  }

  /**
   * Resets the internal counter back to 0.
   * Useful for ensuring test isolation between test cases.
   */
  reset(): void {
    this.counter = 0;
  }

  /**
   * Gets the current counter value without incrementing.
   * Useful for assertions in tests.
   */
  getCurrentCount(): number {
    return this.counter;
  }
}
