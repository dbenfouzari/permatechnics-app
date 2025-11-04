import { v7 as uuidv7, validate as validateUUID } from "uuid";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import type { ProductionUnit } from "../value-objects/ProductionUnit";
import type { VarietyName } from "../value-objects/VarietyName";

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

export interface VarietyProps {
  id: string;
  name: VarietyName;
  cropId: string;
  productionUnit: ProductionUnit;
}

type VarietyCreationError = InvalidVarietyIdError | InvalidVarietyCropIdError;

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
  private readonly _name: VarietyName;
  readonly cropId: string;
  private readonly _productionUnit: ProductionUnit;

  private constructor(
    id: string,
    name: VarietyName,
    cropId: string,
    productionUnit: ProductionUnit
  ) {
    this.id = id;
    this._name = name;
    this.cropId = cropId;
    this._productionUnit = productionUnit;
  }

  get name(): VarietyName {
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

    return Result.succeed(
      new Variety(props.id, props.name, props.cropId, props.productionUnit)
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
    name: VarietyName,
    cropId: string,
    productionUnit: ProductionUnit
  ): Result.Result<Variety, VarietyCreationError> {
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
   * @returns A new Variety instance with the updated name (immutable)
   */
  rename(newName: VarietyName): Variety {
    return new Variety(this.id, newName, this.cropId, this._productionUnit);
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
    return this._name.matches(query);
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
    return this._name.toString();
  }

  /**
   * Serializes the variety to a plain object for persistence or API responses
   */
  toJSON(): { id: string; name: string; cropId: string; productionUnit: string } {
    return {
      id: this.id,
      name: this._name.getValue(),
      cropId: this.cropId,
      productionUnit: this._productionUnit.value,
    };
  }
}
