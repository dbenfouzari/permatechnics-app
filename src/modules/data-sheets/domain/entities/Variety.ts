import { Entity } from "@/libs/domain/Entity";
import { Option } from "@/libs/std/Option";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { CropId } from "../value-objects/CropId";
import { ProductionUnit } from "../value-objects/ProductionUnit";
import { VarietyId } from "../value-objects/VarietyId";
import { VarietyName } from "../value-objects/VarietyName";

export type VarietySource = "system" | "custom";

/**
 * Error thrown when variety creation fails due to invalid properties
 */
export class InvalidVarietyError extends TaggedError("InvalidVariety")<{
  cause: unknown;
}> {}

/**
 * Raw properties for creating a system Variety
 */
interface CreateSystemVarietyProps {
  id: string;
  name: string;
  cropId: string;
  productionUnit: string;
}

/**
 * Raw properties for creating a derived custom Variety
 */
interface CreateDerivedVarietyProps {
  id: string;
  name: string;
  cropId: string;
  productionUnit: string;
  systemVarietyId: string;
}

/**
 * Raw properties for creating a standalone custom Variety
 */
interface CreateStandaloneVarietyProps {
  id: string;
  name: string;
  cropId: string;
  productionUnit: string;
}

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
 * - System varieties are the base reference varieties
 * - Custom varieties can be derived from system varieties or standalone
 *
 * Examples: Tomate Coeur de Boeuf, Carotte de Colmar, Salade Batavia
 */
export class Variety extends Entity<VarietyId> {
  private readonly _name: VarietyName;
  readonly cropId: CropId;
  private readonly _productionUnit: ProductionUnit;
  private readonly _source: VarietySource;
  private readonly _systemVarietyId: Option.Option<VarietyId>;

  private constructor(
    id: VarietyId,
    name: VarietyName,
    cropId: CropId,
    productionUnit: ProductionUnit,
    source: VarietySource,
    systemVarietyId: Option.Option<VarietyId>
  ) {
    super(id);
    this._name = name;
    this.cropId = cropId;
    this._productionUnit = productionUnit;
    this._source = source;
    this._systemVarietyId = systemVarietyId;
  }

  get name(): VarietyName {
    return this._name;
  }

  get productionUnit(): ProductionUnit {
    return this._productionUnit;
  }

  get source(): VarietySource {
    return this._source;
  }

  /**
   * Creates a system variety with validation
   *
   * Accepts raw string data and validates it before constructing the entity.
   * System varieties are the base reference varieties in the system.
   *
   * @param props - Raw system variety properties (strings)
   * @returns Result with either the Variety or an InvalidVarietyError
   *
   * @example
   * const result = Variety.createSystem({
   *   id: "550e8400-...",
   *   name: "Tomate Coeur de Boeuf",
   *   cropId: "123e4567-...",
   *   productionUnit: "kg"
   * });
   */
  static createSystem(
    props: CreateSystemVarietyProps
  ): Result.Result<Variety, InvalidVarietyError> {
    return pipe(
      Result.combine(
        VarietyId.create(props.id),
        VarietyName.create(props.name),
        CropId.create(props.cropId),
        ProductionUnit.create(props.productionUnit)
      ),
      Result.mapError((cause) => new InvalidVarietyError({ cause })),
      Result.map(
        ([id, name, cropId, productionUnit]) =>
          new Variety(id, name, cropId, productionUnit, "system", Option.none)
      )
    );
  }

  /**
   * Creates a custom variety derived from a system variety
   *
   * Accepts raw string data and validates it before constructing the entity.
   * Derived varieties reference a system variety as their base.
   *
   * @param props - Raw derived variety properties (strings, includes systemVarietyId)
   * @returns Result with either the Variety or an InvalidVarietyError
   *
   * @example
   * const result = Variety.createDerived({
   *   id: "550e8400-...",
   *   name: "Tomate Coeur de Boeuf Bio",
   *   cropId: "123e4567-...",
   *   productionUnit: "kg",
   *   systemVarietyId: "987fcdeb-..."
   * });
   */
  static createDerived(
    props: CreateDerivedVarietyProps
  ): Result.Result<Variety, InvalidVarietyError> {
    return pipe(
      Result.combine(
        VarietyId.create(props.id),
        VarietyName.create(props.name),
        CropId.create(props.cropId),
        ProductionUnit.create(props.productionUnit),
        VarietyId.create(props.systemVarietyId)
      ),
      Result.mapError((cause) => new InvalidVarietyError({ cause })),
      Result.map(
        ([id, name, cropId, productionUnit, systemVarietyId]) =>
          new Variety(
            id,
            name,
            cropId,
            productionUnit,
            "custom",
            Option.some(systemVarietyId)
          )
      )
    );
  }

  /**
   * Creates a standalone custom variety (not derived from a system variety)
   *
   * Accepts raw string data and validates it before constructing the entity.
   * Standalone varieties are custom varieties created from scratch.
   *
   * @param props - Raw standalone variety properties (strings)
   * @returns Result with either the Variety or an InvalidVarietyError
   *
   * @example
   * const result = Variety.createStandalone({
   *   id: "550e8400-...",
   *   name: "Ma Variété Personnalisée",
   *   cropId: "123e4567-...",
   *   productionUnit: "bunch"
   * });
   */
  static createStandalone(
    props: CreateStandaloneVarietyProps
  ): Result.Result<Variety, InvalidVarietyError> {
    return pipe(
      Result.combine(
        VarietyId.create(props.id),
        VarietyName.create(props.name),
        CropId.create(props.cropId),
        ProductionUnit.create(props.productionUnit)
      ),
      Result.mapError((cause) => new InvalidVarietyError({ cause })),
      Result.map(
        ([id, name, cropId, productionUnit]) =>
          new Variety(id, name, cropId, productionUnit, "custom", Option.none)
      )
    );
  }

  /**
   * Renames this variety with validation
   *
   * Returns a new Variety instance with the updated name (immutable update pattern).
   *
   * @param newName - The new name value object
   * @returns A new Variety instance with the updated name
   *
   * @example
   * const variety = Result.unwrap(Variety.createSystem({ ... }));
   * const newName = Result.unwrap(VarietyName.create("Nouveau Nom"));
   * const renamed = variety.rename(newName);
   *
   * console.log(variety.name.value);  // Original unchanged
   * console.log(renamed.name.value);  // New name
   */
  rename(newName: VarietyName): Variety {
    return new Variety(
      this.id,
      newName,
      this.cropId,
      this._productionUnit,
      this._source,
      this._systemVarietyId
    );
  }

  /**
   * Changes the production unit for this variety
   *
   * Returns a new Variety instance with the updated production unit (immutable).
   *
   * @param newUnit - The new production unit
   * @returns A new Variety instance with the updated production unit
   *
   * @example
   * const variety = Result.unwrap(Variety.createSystem({ ... }));
   * const renamed = variety.changeProductionUnit(ProductionUnit.bunch());
   */
  changeProductionUnit(newUnit: ProductionUnit): Variety {
    return new Variety(
      this.id,
      this._name,
      this.cropId,
      newUnit,
      this._source,
      this._systemVarietyId
    );
  }

  /**
   * Checks if this variety is a system variety
   *
   * @returns True if this is a system variety
   */
  isSystem(): boolean {
    return this._source === "system";
  }

  /**
   * Checks if this variety is a custom variety
   *
   * @returns True if this is a custom variety
   */
  isCustom(): boolean {
    return this._source === "custom";
  }

  /**
   * Checks if this custom variety is derived from a system variety
   *
   * @returns True if this is a custom variety with a system variety reference
   */
  isDerivedFromSystem(): boolean {
    return this._source === "custom" && Option.isSome(this._systemVarietyId);
  }

  /**
   * Checks if this custom variety is standalone (not derived from system)
   *
   * @returns True if this is a custom variety without a system variety reference
   */
  isStandalone(): boolean {
    return this._source === "custom" && Option.isNone(this._systemVarietyId);
  }

  /**
   * Returns the system variety ID if this is a derived custom variety
   *
   * @returns Option containing the system variety ID, or None if not derived
   */
  getSystemVarietyId(): Option.Option<VarietyId> {
    return this._systemVarietyId;
  }

  /**
   * Checks if this variety belongs to a specific crop
   *
   * @param cropId - The crop ID to check against
   * @returns True if this variety belongs to the specified crop
   */
  belongsToCrop(cropId: CropId): boolean {
    return this.cropId.equals(cropId);
  }

  /**
   * Checks if the variety name matches a search query (case-insensitive)
   *
   * @param query - The search query string
   * @returns True if the variety name contains the query
   */
  matchesSearchQuery(query: string): boolean {
    return this._name.matches(query);
  }

  /**
   * Checks if this variety uses a specific production unit
   *
   * @param unit - The production unit to check
   * @returns True if this variety uses the specified unit
   */
  usesProductionUnit(unit: ProductionUnit): boolean {
    return this._productionUnit.equals(unit);
  }

  /**
   * Returns a simple display name without unit
   *
   * @returns The variety name as a string
   */
  toDisplayName(): string {
    return this._name.toString();
  }

  /**
   * Serializes the variety to a plain object for persistence or API responses
   *
   * @returns A plain object representation
   */
  toJSON(): {
    id: string;
    name: string;
    cropId: string;
    productionUnit: string;
    source: VarietySource;
    systemVarietyId: string | null;
  } {
    return {
      id: this.id.toString(),
      name: this._name.value,
      cropId: this.cropId.toString(),
      productionUnit: this._productionUnit.value,
      source: this._source,
      systemVarietyId: Option.isSome(this._systemVarietyId)
        ? this._systemVarietyId.value.toString()
        : null,
    };
  }
}
