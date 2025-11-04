import { v7 as uuidv7, validate as validateUUID } from "uuid";
import { z } from "zod";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";

/**
 * Error thrown when a crop name is invalid
 */
export class InvalidCropNameError extends TaggedError("InvalidCropName")<{
  message: string;
}> {}

/**
 * Error thrown when a crop ID is invalid (not a valid UUID v7)
 */
export class InvalidCropIdError extends TaggedError("InvalidCropId")<{
  message: string;
}> {}

/**
 * Schema for crop validation
 */
const CropNameSchema = z
  .string()
  .min(2, "Crop name must be at least 2 characters")
  .max(100, "Crop name cannot exceed 100 characters");

export interface CropProps {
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
export class Crop {
  readonly id: string;
  private _name: string;

  private constructor(id: string, name: string) {
    this.id = id;
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  /**
   * Creates a new Crop entity with an existing ID
   * @param props - The crop properties
   * @returns Result with either the created Crop or an error
   */
  static create(
    props: CropProps
  ): Result.Result<Crop, InvalidCropIdError | InvalidCropNameError> {
    // Validate ID (must be a valid UUID)
    if (!validateUUID(props.id)) {
      return Result.fail(
        new InvalidCropIdError({
          message: "Crop ID must be a valid UUID v7",
        })
      );
    }

    // Validate name
    const nameResult = CropNameSchema.safeParse(props.name);
    if (!nameResult.success) {
      return Result.fail(
        new InvalidCropNameError({
          message: nameResult.error.issues[0].message,
        })
      );
    }

    return Result.succeed(new Crop(props.id, nameResult.data.trim()));
  }

  /**
   * Creates a new Crop entity with a generated UUID v7
   * @param name - The crop name
   * @returns Result with either the created Crop or an error
   */
  static createNew(name: string): Result.Result<Crop, InvalidCropNameError> {
    const result = Crop.create({
      id: uuidv7(),
      name,
    });

    if (Result.isFailure(result)) {
      // We know it can only be InvalidCropNameError since we generate a valid UUID
      return result as Result.Result<Crop, InvalidCropNameError>;
    }

    return result;
  }

  /**
   * Renames this crop with validation
   * @param newName - The new name for the crop
   * @returns Result with either a new Crop instance or an error (immutable)
   */
  rename(newName: string): Result.Result<Crop, InvalidCropNameError> {
    const nameResult = CropNameSchema.safeParse(newName);
    if (!nameResult.success) {
      return Result.fail(
        new InvalidCropNameError({
          message: nameResult.error.issues[0].message,
        })
      );
    }

    return Result.succeed(new Crop(this.id, nameResult.data.trim()));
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
    return this._name.toLowerCase().includes(query.toLowerCase().trim());
  }

  /**
   * Returns a display-friendly representation of the crop
   */
  toDisplayName(): string {
    return this._name;
  }

  /**
   * Serializes the crop to a plain object for persistence or API responses
   */
  toJSON(): CropProps {
    return {
      id: this.id,
      name: this._name,
    };
  }
}
