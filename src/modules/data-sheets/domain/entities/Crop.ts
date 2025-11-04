import { v7 as uuidv7, validate as validateUUID } from "uuid";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";
import type { CropName } from "../value-objects/CropName";

/**
 * Error thrown when a crop ID is invalid (not a valid UUID v7)
 */
export class InvalidCropIdError extends TaggedError("InvalidCropId")<{
  message: string;
}> {}

export interface CropProps {
  id: string;
  name: CropName;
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
export class Crop {
  readonly id: string;
  private readonly _name: CropName;

  private constructor(id: string, name: CropName) {
    this.id = id;
    this._name = name;
  }

  get name(): CropName {
    return this._name;
  }

  /**
   * Creates a new Crop entity with an existing ID
   * @param props - The crop properties
   * @returns Result with either the created Crop or an error
   */
  static create(props: CropProps): Result.Result<Crop, InvalidCropIdError> {
    // Validate ID (must be a valid UUID)
    if (!validateUUID(props.id)) {
      return Result.fail(
        new InvalidCropIdError({
          message: "Crop ID must be a valid UUID v7",
        })
      );
    }

    return Result.succeed(new Crop(props.id, props.name));
  }

  /**
   * Creates a new Crop entity with a generated UUID v7
   * @param name - The crop name
   * @returns Result with either the created Crop or an error
   */
  static createNew(name: CropName): Crop {
    return new Crop(uuidv7(), name);
  }

  /**
   * Renames this crop with validation
   * @param newName - The new name for the crop
   * @returns A new Crop instance with the updated name (immutable)
   */
  rename(newName: CropName): Crop {
    return new Crop(this.id, newName);
  }

  /**
   * Checks if this crop represents the same entity as another
   * Two crops are the same if they share the same ID
   */
  isSameAs(other: Crop): boolean {
    return this.id === other.id;
  }

  /**
   * Checks if the crop name matches a search query (case-insensitive)
   */
  matchesSearchQuery(query: string): boolean {
    return this._name.matches(query);
  }

  /**
   * Returns a display-friendly representation of the crop
   */
  toDisplayName(): string {
    return this._name.toString();
  }

  /**
   * Serializes the crop to a plain object for persistence or API responses
   */
  toJSON(): { id: string; name: string } {
    return {
      id: this.id,
      name: this._name.getValue(),
    };
  }
}
