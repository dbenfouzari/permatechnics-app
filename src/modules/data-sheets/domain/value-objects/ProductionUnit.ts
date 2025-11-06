import { z } from "zod";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { parseWithSchema } from "@/libs/zod";

/**
 * Error thrown when a production unit value is invalid
 */
export class InvalidProductionUnitError extends TaggedError("InvalidProductionUnit")<{
  providedValue: string;
}> {}

/**
 * Schema for production unit validation
 */
const ProductionUnitSchema = z.enum(["kg", "bunch", "unit"]);

export type ProductionUnitValue = z.infer<typeof ProductionUnitSchema>;

/**
 * ProductionUnit is a value object representing the unit of measurement
 * for agricultural production.
 *
 * Supported units:
 * - kg: Kilograms
 * - bunch: Bottes (bunches)
 * - unit: Unités (individual items)
 */
export class ProductionUnit {
  private readonly _value: ProductionUnitValue;

  private constructor(value: ProductionUnitValue) {
    this._value = value;
  }

  /**
   * Gets the value of the production unit
   */
  getValue(): ProductionUnitValue {
    return this._value;
  }

  /**
   * Gets the value of the production unit (alias for getValue)
   */
  get value(): ProductionUnitValue {
    return this._value;
  }

  /**
   * Creates a new ProductionUnit from a string value
   * @param value - The production unit value
   * @returns Result with either the ProductionUnit or an error
   */
  static create(
    value: string
  ): Result.Result<ProductionUnit, InvalidProductionUnitError> {
    return pipe(
      parseWithSchema(
        ProductionUnitSchema,
        value,
        new InvalidProductionUnitError({ providedValue: value })
      ),
      Result.map(
        (validatedValue: ProductionUnitValue) => new ProductionUnit(validatedValue)
      )
    );
  }

  /**
   * Creates a ProductionUnit for kilograms
   */
  static kg(): ProductionUnit {
    return new ProductionUnit("kg");
  }

  /**
   * Creates a ProductionUnit for bunches
   */
  static bunch(): ProductionUnit {
    return new ProductionUnit("bunch");
  }

  /**
   * Creates a ProductionUnit for units
   */
  static unit(): ProductionUnit {
    return new ProductionUnit("unit");
  }

  /**
   * Returns the string representation of the production unit
   */
  toString(): string {
    return this._value;
  }

  /**
   * Checks if this production unit equals another
   */
  equals(other: ProductionUnit): boolean {
    return this._value === other._value;
  }
}
