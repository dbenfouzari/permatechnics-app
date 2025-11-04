import { v7 as uuidv7, validate as validateUUID } from "uuid";
import { z } from "zod";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import type { ProductionUnit } from "../value-objects/ProductionUnit";

/**
 * Error thrown when a variety name is invalid
 */
export class InvalidVarietyNameError extends TaggedError("InvalidVarietyName")<{
  message: string;
}> {}

/**
 * Error thrown when a variety ID is invalid (not a valid UUID v7)
 */
export class InvalidVarietyIdError extends TaggedError("InvalidVarietyId")<{
  message: string;
}> {}

/**
 * Error thrown when a variety's crop ID is invalid (not a valid UUID v7)
 */
export class InvalidVarietyCropIdError extends TaggedError("InvalidVarietyCropId")<{
  message: string;
}> {}

/**
 * Schema for variety validation
 */
const VarietyNameSchema = z
  .string()
  .min(2, "Variety name must be at least 2 characters")
  .max(100, "Variety name cannot exceed 100 characters");

export interface VarietyProps {
  id: string;
  name: string;
  cropId: string;
  productionUnit: ProductionUnit;
}

type VarietyCreationError =
  | InvalidVarietyIdError
  | InvalidVarietyNameError
  | InvalidVarietyCropIdError;

/**
 * Variety represents a specific variety of a crop.
 * A variety belongs to a crop and has its own production unit.
 *
 * Domain behaviors:
 * - Enforce crop relationship through cropId
 * - Manage production unit configuration
 * - Validate variety names and data
 * - Support variety comparison and search
 * - Calculate production metrics
 *
 * Business rules:
 * - A variety must always belong to a crop
 * - Production unit can be changed based on business needs
 * - Variety names must be descriptive and unique within a crop
 *
 * Examples: Tomate Coeur de Boeuf, Carotte de Colmar, Salade Batavia
 */
export class Variety {
  readonly id: string;
  private readonly _name: string;
  readonly cropId: string;
  private readonly _productionUnit: ProductionUnit;

  private constructor(
    id: string,
    name: string,
    cropId: string,
    productionUnit: ProductionUnit
  ) {
    this.id = id;
    this._name = name;
    this.cropId = cropId;
    this._productionUnit = productionUnit;
  }

  get name(): string {
    return this._name;
  }

  get productionUnit(): ProductionUnit {
    return this._productionUnit;
  }

  /**
   * Creates a new Variety entity with an existing ID
   * @param props - The variety properties
   * @returns Result with either the created Variety or an error
   */
  static create(props: VarietyProps): Result.Result<Variety, VarietyCreationError> {
    // Validate ID (must be a valid UUID)
    if (!validateUUID(props.id)) {
      return Result.fail(
        new InvalidVarietyIdError({
          message: "Variety ID must be a valid UUID v7",
        })
      );
    }

    // Validate crop ID (must be a valid UUID)
    if (!validateUUID(props.cropId)) {
      return Result.fail(
        new InvalidVarietyCropIdError({
          message: "Crop ID must be a valid UUID v7",
        })
      );
    }

    // Validate name
    const nameResult = VarietyNameSchema.safeParse(props.name);
    if (!nameResult.success) {
      return Result.fail(
        new InvalidVarietyNameError({
          message: nameResult.error.issues[0].message,
        })
      );
    }

    return Result.succeed(
      new Variety(props.id, nameResult.data.trim(), props.cropId, props.productionUnit)
    );
  }

  /**
   * Creates a new Variety entity with a generated UUID v7
   * @param name - The variety name
   * @param cropId - The crop ID this variety belongs to
   * @param productionUnit - The production unit
   * @returns Result with either the created Variety or an error
   */
  static createNew(
    name: string,
    cropId: string,
    productionUnit: ProductionUnit
  ): Result.Result<
    Variety,
    InvalidVarietyIdError | InvalidVarietyNameError | InvalidVarietyCropIdError
  > {
    return Variety.create({
      id: uuidv7(),
      name,
      cropId,
      productionUnit,
    });
  }

  /**
   * Renames this variety with validation
   * @param newName - The new name for the variety
   * @returns Result with either a new Variety instance or an error (immutable)
   */
  rename(newName: string): Result.Result<Variety, InvalidVarietyNameError> {
    const nameResult = VarietyNameSchema.safeParse(newName);
    if (!nameResult.success) {
      return Result.fail(
        new InvalidVarietyNameError({
          message: nameResult.error.issues[0].message,
        })
      );
    }

    return Result.succeed(
      new Variety(this.id, nameResult.data.trim(), this.cropId, this._productionUnit)
    );
  }

  /**
   * Changes the production unit for this variety
   * @param newUnit - The new production unit
   * @returns A new Variety instance with the updated production unit (immutable)
   */
  changeProductionUnit(newUnit: ProductionUnit): Variety {
    return new Variety(this.id, this._name, this.cropId, newUnit);
  }

  /**
   * Checks if this variety represents the same entity as another
   * Two varieties are the same if they share the same ID
   */
  isSameAs(other: Variety): boolean {
    return this.id === other.id;
  }

  /**
   * Checks if this variety belongs to a specific crop
   */
  belongsToCrop(cropId: string): boolean {
    return this.cropId === cropId;
  }

  /**
   * Checks if the variety name matches a search query (case-insensitive)
   */
  matchesSearchQuery(query: string): boolean {
    return this._name.toLowerCase().includes(query.toLowerCase().trim());
  }

  /**
   * Checks if this variety uses a specific production unit
   */
  usesProductionUnit(unit: ProductionUnit): boolean {
    return this._productionUnit.equals(unit);
  }

  /**
   * Returns a simple display name without unit
   */
  toDisplayName(): string {
    return this._name;
  }

  /**
   * Serializes the variety to a plain object for persistence or API responses
   */
  toJSON(): Omit<VarietyProps, "productionUnit"> & { productionUnit: string } {
    return {
      id: this.id,
      name: this._name,
      cropId: this.cropId,
      productionUnit: this._productionUnit.value,
    };
  }
}
