import { describe, expect, it } from "bun:test";
import { Result } from "./Result";
import { UUID } from "./UUID";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

describe("UUID", () => {
  const validUUIDString = "550e8400-e29b-41d4-a716-446655440000";
  const invalidUUIDString = "not-a-uuid";

  describe("create", () => {
    it("should create UUID from valid UUID string", () => {
      const result = UUID.create(validUUIDString);
      expect(Result.isSuccess(result)).toBe(true);
    });

    it("should have _tag property", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid._tag).toBe("UUID");
    });

    it("should fail for invalid UUID string", () => {
      const result = UUID.create(invalidUUIDString);
      expect(Result.isFailure(result)).toBe(true);
    });

    it("should preserve the UUID value", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid.value).toBe(validUUIDString);
    });
  });

  describe("generate", () => {
    it("should generate a valid UUID v7", () => {
      const uuid = UUID.generate();
      expect(uuid._tag).toBe("UUID");
    });

    it("should generate different UUIDs on each call", () => {
      const uuid1 = UUID.generate();
      const uuid2 = UUID.generate();
      expect(uuid1.equals(uuid2)).toBe(false);
    });

    it("should generate UUID with valid format", () => {
      const uuid = UUID.generate();
      expect(UUID_PATTERN.test(uuid.toString())).toBe(true);
    });
  });

  describe("equals", () => {
    it("should return true for same UUID values", () => {
      const uuid1 = Result.unwrap(UUID.create(validUUIDString));
      const uuid2 = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid1.equals(uuid2)).toBe(true);
    });

    it("should return false for different UUID values", () => {
      const uuid1 = UUID.generate();
      const uuid2 = UUID.generate();
      expect(uuid1.equals(uuid2)).toBe(false);
    });
  });

  describe("toString", () => {
    it("should return string representation of UUID", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid.toString()).toBe(validUUIDString);
    });

    it("should return same value as the internal value", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid.toString()).toBe(uuid.value);
    });
  });

  describe("toJSON", () => {
    it("should serialize to string", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid.toJSON()).toBe(validUUIDString);
    });

    it("should be same as toString", () => {
      const uuid = UUID.generate();
      expect(uuid.toJSON()).toBe(uuid.toString());
    });
  });

  describe("value getter", () => {
    it("should return the internal UUID string", () => {
      const uuid = Result.unwrap(UUID.create(validUUIDString));
      expect(uuid.value).toBe(validUUIDString);
    });

    it("should be of type string", () => {
      const uuid = UUID.generate();
      expect(typeof uuid.value).toBe("string");
    });
  });
});
