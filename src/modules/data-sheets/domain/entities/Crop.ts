import { Entity } from "@/libs/domain/Entity";
import { pipe } from "@/libs/std/pipe";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import { CropId } from "../value-objects/CropId";
import { CropName } from "../value-objects/CropName";

/**
 * Error thrown when crop creation fails due to invalid properties
 */
export class InvalidCropError extends TaggedError("InvalidCrop")<{
  cause: unknown;
}> {}

/**
 * Raw properties for creating a Crop entity
 */
export interface CreateCropProps {
  id: string;
  name: string;
}

/**
 * Crop represents an agricultural crop (culture).
 * A crop is a type of plant that is cultivated for food or other purposes.
 *
 * Domain behaviors:
 * - Validate and normalize crop names
 * - Ensure uniqueness through ID management
 * - Provide semantic comparison
 *
 * Examples: Tomate, Carotte, Salade
 */
export class Crop extends Entity<CropId> {
  private readonly _name: CropName;

  private constructor(id: CropId, name: CropName) {
    super(id);
    this._name = name;
  }

  get name(): CropName {
    return this._name;
  }

  /**
   * Creates a new Crop entity with validation
   *
   * Accepts raw string data and validates it before constructing the entity.
   * This is the ONLY way to create a Crop entity, ensuring all instances are valid.
   *
   * @param props - Raw crop properties (strings)
   * @returns Result with either the Crop or an InvalidCropError
   *
   * @example
   * const result = Crop.create({
   *   id: "550e8400-e29b-41d4-a716-446655440000",
   *   name: "Tomate"
   * });
   *
   * if (Result.isSuccess(result)) {
   *   const crop = Result.unwrap(result);
   *   console.log(crop.name.value); // "Tomate"
   * }
   */
  static create(props: CreateCropProps): Result.Result<Crop, InvalidCropError> {
    return pipe(
      Result.combine(CropId.create(props.id), CropName.create(props.name)),
      Result.mapError((cause) => new InvalidCropError({ cause })),
      Result.map(([id, name]) => new Crop(id, name))
    );
  }

  /**
   * Renames this crop with validation
   *
   * Returns a new Crop instance with the updated name (immutable update pattern).
   *
   * @param newName - The new name value object
   * @returns A new Crop instance with the updated name
   *
   * @example
   * const crop = Result.unwrap(Crop.create({ id: "...", name: "Tomate" }));
   * const newName = Result.unwrap(CropName.create("Carotte"));
   * const renamedCrop = crop.rename(newName);
   *
   * console.log(crop.name.value);        // "Tomate" (original unchanged)
   * console.log(renamedCrop.name.value); // "Carotte"
   */
  rename(newName: CropName): Crop {
    return new Crop(this.id, newName);
  }

  /**
   * Checks if the crop name matches a search query (case-insensitive)
   *
   * @param query - The search query string
   * @returns True if the crop name contains the query
   *
   * @example
   * const crop = Result.unwrap(Crop.create({ id: "...", name: "Tomate" }));
   * console.log(crop.matchesSearchQuery("tom")); // true
   * console.log(crop.matchesSearchQuery("TOM")); // true
   * console.log(crop.matchesSearchQuery("car")); // false
   */
  matchesSearchQuery(query: string): boolean {
    return this._name.matches(query);
  }

  /**
   * Returns a display-friendly representation of the crop
   *
   * @returns The crop name as a string
   *
   * @example
   * const crop = Result.unwrap(Crop.create({ id: "...", name: "Tomate" }));
   * console.log(crop.toDisplayName()); // "Tomate"
   */
  toDisplayName(): string {
    return this._name.toString();
  }

  /**
   * Serializes the crop to a plain object for persistence or API responses
   *
   * @returns A plain object representation
   *
   * @example
   * const crop = Result.unwrap(Crop.create({ id: "...", name: "Tomate" }));
   * const json = crop.toJSON();
   * // { id: "550e8400-...", name: "Tomate" }
   */
  toJSON(): { id: string; name: string } {
    return {
      id: this.id.toString(),
      name: this._name.value,
    };
  }
}
