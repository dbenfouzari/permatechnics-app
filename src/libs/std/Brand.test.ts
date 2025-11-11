import { describe, expect, it } from "bun:test";
import type { Branded } from "./Brand";
import { brand, unbrand } from "./Brand";

describe("Brand", () => {
  type UserId = Branded<string, "UserId">;
  type Email = Branded<string, "Email">;
  type Age = Branded<number, "Age">;

  describe("brand", () => {
    it("should brand a string value", () => {
      const userId = brand<UserId>("123e4567-e89b-12d3-a456-426614174000");
      expect(typeof userId).toBe("string");
    });

    it("should brand a number value", () => {
      const age = brand<Age>(25);
      expect(typeof age).toBe("number");
    });

    it("should preserve the original value", () => {
      const original = "test@example.com";
      const email = brand<Email>(original);
      expect(email as string).toBe(original);
    });
  });

  describe("unbrand", () => {
    it("should remove brand from string", () => {
      const userId = brand<UserId>("123");
      const unbranded = unbrand(userId);
      expect(unbranded).toBe("123");
    });

    it("should remove brand from number", () => {
      const age = brand<Age>(25);
      const unbranded = unbrand(age);
      expect(unbranded).toBe(25);
    });

    it("should return the same runtime value", () => {
      const original = "test";
      const branded = brand<UserId>(original);
      const unbranded = unbrand(branded);
      expect(unbranded).toBe(original);
    });
  });

  describe("type safety", () => {
    it("should prevent assigning different branded types", () => {
      const userId = brand<UserId>("123");
      const email = brand<Email>("test@example.com");

      // TypeScript should catch this at compile time
      // @ts-expect-error - Cannot assign UserId to Email
      const _wrong: Email = userId;

      // But runtime values are still the same type
      expect(typeof userId).toBe(typeof email);
    });
  });
});
