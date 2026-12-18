import { describe, expect, it } from "vitest";
import { applyStatusChange, Delivery } from "./deliveries";

function makeDelivery(id: number, status: Delivery["status"]): Delivery {
  return {
    id,
    code: `DLV-${id}`,
    customerName: `Cliente ${id}`,
    address: "Calle 1",
    status,
    etaMinutes: 20,
    createdAt: "2026-12-01T10:00:00Z",
  };
}

describe("applyStatusChange", () => {
  it("returns a new list with the updated delivery", () => {
    const list = [makeDelivery(1, "pending"), makeDelivery(2, "assigned")];

    const next = applyStatusChange(list, 1, "assigned");

    expect(next).not.toBe(list);
    expect(next.find((d) => d.id === 1)?.status).toBe("assigned");
  });

  it("does not mutate the original list or its items", () => {
    const list = [makeDelivery(1, "pending")];

    applyStatusChange(list, 1, "assigned");

    expect(list[0].status).toBe("pending");
  });

  it("keeps the other deliveries untouched", () => {
    const list = [makeDelivery(1, "pending"), makeDelivery(2, "assigned")];

    const next = applyStatusChange(list, 1, "cancelled");

    expect(next.find((d) => d.id === 2)?.status).toBe("assigned");
  });

  it("returns an equal list when the id does not exist", () => {
    const list = [makeDelivery(1, "pending")];

    expect(applyStatusChange(list, 99, "assigned")).toEqual(list);
  });
});
