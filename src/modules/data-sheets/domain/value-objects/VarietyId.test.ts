import { describe, expect, it } from "bun:test";
import { Result } from "@/libs/std/Result";
import { UUID } from "@/libs/std/UUID";
import { VarietyId } from "./VarietyId";

describe("VarietyId", () => {
  const validUUIDString = "550e8400-e29b-41d4-a716-446655440000";
  const invalidUUIDString = "not-a-uuid";

  describe("create", () => {
    it("should create VarietyId from valid UUID string", () => {
      const result = VarietyId.create(validUUIDString);
      expect(Result.isSuccess(result)).toBe(true);
    });

    it("should have _tag property set to VarietyId", () => {
      const varietyId = Result.unwrap(VarietyId.create(validUUIDString));
      expect(varietyId._tag).toBe("VarietyId");
    });

    it("should fail for invalid UUID string", () => {
      const result = VarietyId.create(invalidUUIDString);
      expect(Result.isFailure(result)).toBe(true);
    });

    it("should contain a UUID value object", () => {
      const varietyId = Result.unwrap(VarietyId.create(validUUIDString));
      expect(varietyId.value._tag).toBe("UUID");
    });
  });

  describe("fromUUID", () => {
    it("should create VarietyId from UUID", () => {
      const uuid = UUID.generate();
      const varietyId = VarietyId.fromUUID(uuid);
      expect(varietyId._tag).toBe("VarietyId");
    });

    it("should preserve the UUID value", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      const varietyId = VarietyId.fromUUID(uuid);
      expect(varietyId.value.equals(uuid)).toBe(true);
    });
  });

  describe("equals", () => {
    it("should return true for same VarietyId values", () => {
      const id1 = Result.unwrap(VarietyId.create(validUUIDString));
      const id2 = Result.unwrap(VarietyId.create(validUUIDString));
      expect(id1.equals(id2)).toBe(true);
    });

    it("should return false for different VarietyId values", () => {
      const uuid1 = UUID.generate();
      const uuid2 = UUID.generate();
      const id1 = VarietyId.fromUUID(uuid1);
      const id2 = VarietyId.fromUUID(uuid2);
      expect(id1.equals(id2)).toBe(false);
    });
  });

  describe("toString", () => {
    it("should return string representation", () => {
      const varietyId = Result.unwrap(VarietyId.create(validUUIDString));
      expect(varietyId.toString()).toBe(validUUIDString);
    });

    it("should delegate to UUID toString", () => {
      const uuid = UUID.generate();
      const varietyId = VarietyId.fromUUID(uuid);
      expect(varietyId.toString()).toBe(varietyId.value.toString());
    });
  });

  describe("toJSON", () => {
    it("should serialize to string", () => {
      const varietyId = Result.unwrap(VarietyId.create(validUUIDString));
      expect(varietyId.toJSON()).toBe(validUUIDString);
    });

    it("should be same as toString", () => {
      const uuid = UUID.generate();
      const varietyId = VarietyId.fromUUID(uuid);
      expect(varietyId.toJSON()).toBe(varietyId.toString());
    });
  });

  describe("value getter", () => {
    it("should return the internal UUID", () => {
      const uuid = UUID.generate();
      const varietyId = VarietyId.fromUUID(uuid);
      expect(varietyId.value.equals(uuid)).toBe(true);
    });

    it("should be a UUID instance", () => {
      const uuid = UUID.generate();
      const varietyId = VarietyId.fromUUID(uuid);
      expect(varietyId.value._tag).toBe("UUID");
    });
  });
});
