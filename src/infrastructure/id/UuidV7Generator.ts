import { v7 as uuidv7 } from "uuid";
import type { IdGenerator } from "@/libs/domain/IdGenerator";

/**
 * Production implementation of IdGenerator using UUID v7.
 *
 * UUID v7 is time-ordered, which provides:
 * - Chronological sorting by creation time
 * - Better database index performance
 * - Globally unique identifiers
 *
 * @example
 * ```typescript
 * const generator = new UuidV7Generator();
 * const id = generator.generate();
 * // => "018e8c5a-1234-7abc-9def-0123456789ab"
 * ```
 */
export class UuidV7Generator implements IdGenerator {
  generate(): string {
    return uuidv7();
  }
}
