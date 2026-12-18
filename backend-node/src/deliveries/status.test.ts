import { describe, expect, it } from "vitest";
import { canTransition, isStatus } from "./status";

describe("canTransition", () => {
  it("allows the happy path", () => {
    expect(canTransition("pending", "assigned")).toBe(true);
    expect(canTransition("assigned", "in_transit")).toBe(true);
    expect(canTransition("in_transit", "delivered")).toBe(true);
  });

  it("allows cancelling before delivery", () => {
    expect(canTransition("pending", "cancelled")).toBe(true);
    expect(canTransition("assigned", "cancelled")).toBe(true);
    expect(canTransition("in_transit", "cancelled")).toBe(true);
  });

  it("does not skip steps", () => {
    expect(canTransition("pending", "delivered")).toBe(false);
    expect(canTransition("pending", "in_transit")).toBe(false);
  });

  it("treats delivered as final", () => {
    expect(canTransition("delivered", "in_transit")).toBe(false);
    expect(canTransition("delivered", "cancelled")).toBe(false);
    expect(canTransition("delivered", "pending")).toBe(false);
  });

  it("treats cancelled as final", () => {
    expect(canTransition("cancelled", "pending")).toBe(false);
    expect(canTransition("cancelled", "assigned")).toBe(false);
  });
});

describe("isStatus", () => {
  it("accepts known statuses only", () => {
    expect(isStatus("pending")).toBe(true);
    expect(isStatus("flying")).toBe(false);
    expect(isStatus(42)).toBe(false);
  });
});
