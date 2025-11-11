/**
 * Brand module - Provides branded types for compile-time type safety
 *
 * Branded types allow you to create distinct types from the same base type,
 * preventing accidental mixing of semantically different values.
 *
 * @example
 * type UserId = Branded<string, "UserId">;
 * type Email = Branded<string, "Email">;
 *
 * const userId = brand<UserId>("123");
 * const email = brand<Email>("test@example.com");
 *
 * // TypeScript error: Type 'UserId' is not assignable to type 'Email'
 * const wrong: Email = userId;
 */

/**
 * Creates a branded type from a base type
 *
 * @template Base - The base type to brand (e.g., string, number)
 * @template BrandName - A unique string literal identifying the brand
 *
 * @example
 * type ProductId = Branded<string, "ProductId">;
 * type Quantity = Branded<number, "Quantity">;
 */
export type Branded<Base, BrandName extends string> = Base & {
  readonly __brand: BrandName;
};

/**
 * Brands a value with a specific brand
 *
 * This is a type-level operation only - no runtime overhead.
 * The function simply casts the value to the branded type.
 *
 * @template T - The branded type to create
 * @param value - The value to brand
 * @returns The same value, but typed as the branded type
 *
 * @example
 * type UserId = Branded<string, "UserId">;
 * const userId = brand<UserId>("550e8400-e29b-41d4-a716-446655440000");
 */
export const brand = <T extends Branded<unknown, string>>(value: unknown): T => {
  return value as T;
};

/**
 * Removes the brand from a branded value
 *
 * This extracts the underlying base type from a branded type.
 * Like `brand()`, this is a type-level operation with no runtime cost.
 *
 * @template Base - The base type
 * @template BrandName - The brand name
 * @param value - The branded value
 * @returns The underlying base value
 *
 * @example
 * type UserId = Branded<string, "UserId">;
 * const userId = brand<UserId>("123");
 * const rawString = unbrand(userId); // string
 */
export const unbrand = <Base, BrandName extends string>(
  value: Branded<Base, BrandName>
): Base => {
  return value as Base;
};
