import { describe, expect, it } from "bun:test";
import { Result } from "@/libs/std/Result";
import { UUID } from "@/libs/std/UUID";
import { CropId } from "./CropId";

describe("CropId", () => {
  const validUUIDString = "550e8400-e29b-41d4-a716-446655440000";
  const invalidUUIDString = "not-a-uuid";

  describe("create", () => {
    it("should create CropId from valid UUID string", () => {
      const result = CropId.create(validUUIDString);
      expect(Result.isSuccess(result)).toBe(true);
    });

    it("should have _tag property set to CropId", () => {
      const cropId = Result.unwrap(CropId.create(validUUIDString));
      expect(cropId._tag).toBe("CropId");
    });

    it("should fail for invalid UUID string", () => {
      const result = CropId.create(invalidUUIDString);
      expect(Result.isFailure(result)).toBe(true);
    });

    it("should contain a UUID value object", () => {
      const cropId = Result.unwrap(CropId.create(validUUIDString));
      expect(cropId.value._tag).toBe("UUID");
    });
  });

  describe("fromUUID", () => {
    it("should create CropId from UUID", () => {
      const uuid = UUID.generate();
      const cropId = CropId.fromUUID(uuid);
      expect(cropId._tag).toBe("CropId");
    });

    it("should preserve the UUID value", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      const cropId = CropId.fromUUID(uuid);
      expect(cropId.value.equals(uuid)).toBe(true);
    });
  });

  describe("equals", () => {
    it("should return true for same CropId values", () => {
      const id1 = Result.unwrap(CropId.create(validUUIDString));
      const id2 = Result.unwrap(CropId.create(validUUIDString));
      expect(id1.equals(id2)).toBe(true);
    });

    it("should return false for different CropId values", () => {
      const uuid1 = UUID.generate();
      const uuid2 = UUID.generate();
      const id1 = CropId.fromUUID(uuid1);
      const id2 = CropId.fromUUID(uuid2);
      expect(id1.equals(id2)).toBe(false);
    });
  });

  describe("toString", () => {
    it("should return string representation", () => {
      const cropId = Result.unwrap(CropId.create(validUUIDString));
      expect(cropId.toString()).toBe(validUUIDString);
    });

    it("should delegate to UUID toString", () => {
      const uuid = UUID.generate();
      const cropId = CropId.fromUUID(uuid);
      expect(cropId.toString()).toBe(cropId.value.toString());
    });
  });

  describe("toJSON", () => {
    it("should serialize to string", () => {
      const cropId = Result.unwrap(CropId.create(validUUIDString));
      expect(cropId.toJSON()).toBe(validUUIDString);
    });

    it("should be same as toString", () => {
      const uuid = UUID.generate();
      const cropId = CropId.fromUUID(uuid);
      expect(cropId.toJSON()).toBe(cropId.toString());
    });
  });

  describe("value getter", () => {
    it("should return the internal UUID", () => {
      const uuid = UUID.generate();
      const cropId = CropId.fromUUID(uuid);
      expect(cropId.value.equals(uuid)).toBe(true);
    });

    it("should be a UUID instance", () => {
      const uuid = UUID.generate();
      const cropId = CropId.fromUUID(uuid);
      expect(cropId.value._tag).toBe("UUID");
    });
  });
});
