import { describe, expect, it } from "bun:test";
import { Option } from "@/libs/std/Option";
import { Result } from "@/libs/std/Result";
import { UUID } from "@/libs/std/UUID";
import { CropId } from "../value-objects/CropId";
import { ProductionUnit } from "../value-objects/ProductionUnit";
import { VarietyName } from "../value-objects/VarietyName";
import { Variety } from "./Variety";

describe("Variety - Source and SystemVarietyId", () => {
  const validCropId = CropId.fromUUID(UUID.generate());
  const validName = Result.unwrap(VarietyName.create("Tomate Coeur de Boeuf"));
  const validUnit = ProductionUnit.kg();

  describe("createSystem", () => {
    const createSystemVariety = () =>
      Result.unwrap(
        Variety.createSystem({
          id: UUID.generate().toString(),
          name: validName.value,
          cropId: validCropId.toString(),
          productionUnit: validUnit.value,
        })
      );

    it("should create a system variety with isSystem() returning true", () => {
      const variety = createSystemVariety();
      expect(variety.isSystem()).toBe(true);
    });

    it("should create system variety with isCustom() returning false", () => {
      const variety = createSystemVariety();
      expect(variety.isCustom()).toBe(false);
    });

    it("should create system variety with systemVarietyId as None", () => {
      const variety = createSystemVariety();
      expect(Option.isNone(variety.getSystemVarietyId())).toBe(true);
    });
  });

  describe("createStandalone", () => {
    const createStandaloneVariety = () =>
      Result.unwrap(
        Variety.createStandalone({
          id: UUID.generate().toString(),
          name: validName.value,
          cropId: validCropId.toString(),
          productionUnit: validUnit.value,
        })
      );

    it("should create a standalone variety with isCustom() returning true", () => {
      const variety = createStandaloneVariety();
      expect(variety.isCustom()).toBe(true);
    });

    it("should create standalone variety with isSystem() returning false", () => {
      const variety = createStandaloneVariety();
      expect(variety.isSystem()).toBe(false);
    });

    it("should create standalone variety with isStandalone() returning true", () => {
      const variety = createStandaloneVariety();
      expect(variety.isStandalone()).toBe(true);
    });

    it("should create standalone variety with isDerivedFromSystem() false", () => {
      const variety = createStandaloneVariety();
      expect(variety.isDerivedFromSystem()).toBe(false);
    });

    it("should create standalone variety with systemVarietyId as None", () => {
      const variety = createStandaloneVariety();
      expect(Option.isNone(variety.getSystemVarietyId())).toBe(true);
    });
  });

  describe("createDerived", () => {
    const systemId = UUID.generate();
    const createDerivedVariety = () =>
      Result.unwrap(
        Variety.createDerived({
          id: UUID.generate().toString(),
          name: validName.value,
          cropId: validCropId.toString(),
          productionUnit: validUnit.value,
          systemVarietyId: systemId.toString(),
        })
      );

    it("should create a derived variety with isCustom() returning true", () => {
      const variety = createDerivedVariety();
      expect(variety.isCustom()).toBe(true);
    });

    it("should create derived variety with isSystem() returning false", () => {
      const variety = createDerivedVariety();
      expect(variety.isSystem()).toBe(false);
    });

    it("should create derived variety with isDerivedFromSystem() true", () => {
      const variety = createDerivedVariety();
      expect(variety.isDerivedFromSystem()).toBe(true);
    });

    it("should create derived variety with isStandalone() returning false", () => {
      const variety = createDerivedVariety();
      expect(variety.isStandalone()).toBe(false);
    });

    it("should create derived variety with systemVarietyId as Some", () => {
      const variety = createDerivedVariety();
      expect(Option.isSome(variety.getSystemVarietyId())).toBe(true);
    });

    it("should create derived variety with correct systemVarietyId value", () => {
      const variety = createDerivedVariety();
      expect(Option.unwrap(variety.getSystemVarietyId()).toString()).toBe(
        systemId.toString()
      );
    });
  });

  describe("isSystem", () => {
    it("should return true for system varieties", () => {
      expect(
        Result.unwrap(
          Variety.createSystem({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isSystem()
      ).toBe(true);
    });

    it("should return false for standalone custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createStandalone({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isSystem()
      ).toBe(false);
    });

    it("should return false for derived custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createDerived({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
            systemVarietyId: UUID.generate().toString(),
          })
        ).isSystem()
      ).toBe(false);
    });
  });

  describe("isCustom", () => {
    it("should return true for standalone custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createStandalone({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isCustom()
      ).toBe(true);
    });

    it("should return true for derived custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createDerived({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
            systemVarietyId: UUID.generate().toString(),
          })
        ).isCustom()
      ).toBe(true);
    });

    it("should return false for system varieties", () => {
      expect(
        Result.unwrap(
          Variety.createSystem({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isCustom()
      ).toBe(false);
    });
  });

  describe("isDerivedFromSystem", () => {
    it("should return true for derived custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createDerived({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
            systemVarietyId: UUID.generate().toString(),
          })
        ).isDerivedFromSystem()
      ).toBe(true);
    });

    it("should return false for standalone custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createStandalone({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isDerivedFromSystem()
      ).toBe(false);
    });

    it("should return false for system varieties", () => {
      expect(
        Result.unwrap(
          Variety.createSystem({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isDerivedFromSystem()
      ).toBe(false);
    });
  });

  describe("isStandalone", () => {
    it("should return true for standalone custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createStandalone({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isStandalone()
      ).toBe(true);
    });

    it("should return false for derived custom varieties", () => {
      expect(
        Result.unwrap(
          Variety.createDerived({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
            systemVarietyId: UUID.generate().toString(),
          })
        ).isStandalone()
      ).toBe(false);
    });

    it("should return false for system varieties", () => {
      expect(
        Result.unwrap(
          Variety.createSystem({
            id: UUID.generate().toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).isStandalone()
      ).toBe(false);
    });
  });

  describe("getSystemVarietyId", () => {
    it("should return Some for derived custom varieties", () => {
      const systemId = UUID.generate();
      expect(
        Option.isSome(
          Result.unwrap(
            Variety.createDerived({
              id: UUID.generate().toString(),
              name: validName.value,
              cropId: validCropId.toString(),
              productionUnit: validUnit.value,
              systemVarietyId: systemId.toString(),
            })
          ).getSystemVarietyId()
        )
      ).toBe(true);
    });

    it("should return correct UUID for derived custom varieties", () => {
      const systemId = UUID.generate();
      expect(
        Option.unwrap(
          Result.unwrap(
            Variety.createDerived({
              id: UUID.generate().toString(),
              name: validName.value,
              cropId: validCropId.toString(),
              productionUnit: validUnit.value,
              systemVarietyId: systemId.toString(),
            })
          ).getSystemVarietyId()
        ).toString()
      ).toBe(systemId.toString());
    });

    it("should return None for standalone custom varieties", () => {
      expect(
        Option.isNone(
          Result.unwrap(
            Variety.createStandalone({
              id: UUID.generate().toString(),
              name: validName.value,
              cropId: validCropId.toString(),
              productionUnit: validUnit.value,
            })
          ).getSystemVarietyId()
        )
      ).toBe(true);
    });

    it("should return None for system varieties", () => {
      expect(
        Option.isNone(
          Result.unwrap(
            Variety.createSystem({
              id: UUID.generate().toString(),
              name: validName.value,
              cropId: validCropId.toString(),
              productionUnit: validUnit.value,
            })
          ).getSystemVarietyId()
        )
      ).toBe(true);
    });
  });

  describe("toJSON", () => {
    it("should serialize system variety with source='system'", () => {
      const id = UUID.generate();
      expect(
        Result.unwrap(
          Variety.createSystem({
            id: id.toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).toJSON().source
      ).toBe("system");
    });

    it("should serialize system variety with null systemVarietyId", () => {
      const id = UUID.generate();
      expect(
        Result.unwrap(
          Variety.createSystem({
            id: id.toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).toJSON().systemVarietyId
      ).toBeNull();
    });

    it("should serialize derived variety with source='custom'", () => {
      const id = UUID.generate();
      const systemId = UUID.generate();
      expect(
        Result.unwrap(
          Variety.createDerived({
            id: id.toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
            systemVarietyId: systemId.toString(),
          })
        ).toJSON().source
      ).toBe("custom");
    });

    it("should serialize derived variety with correct systemVarietyId", () => {
      const id = UUID.generate();
      const systemId = UUID.generate();
      expect(
        Result.unwrap(
          Variety.createDerived({
            id: id.toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
            systemVarietyId: systemId.toString(),
          })
        ).toJSON().systemVarietyId
      ).toBe(systemId.toString());
    });

    it("should serialize standalone variety with source='custom'", () => {
      const id = UUID.generate();
      expect(
        Result.unwrap(
          Variety.createStandalone({
            id: id.toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).toJSON().source
      ).toBe("custom");
    });

    it("should serialize standalone variety with null systemVarietyId", () => {
      const id = UUID.generate();
      expect(
        Result.unwrap(
          Variety.createStandalone({
            id: id.toString(),
            name: validName.value,
            cropId: validCropId.toString(),
            productionUnit: validUnit.value,
          })
        ).toJSON().systemVarietyId
      ).toBeNull();
    });
  });
});
