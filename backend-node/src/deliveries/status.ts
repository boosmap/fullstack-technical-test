export type Status = "pending" | "assigned" | "in_transit" | "delivered" | "cancelled";

export const ALLOWED_TRANSITIONS: Record<Status, Status[]> = {
  pending: ["assigned", "cancelled"],
  assigned: ["in_transit", "cancelled"],
  in_transit: ["delivered", "cancelled"],
  delivered: ["in_transit", "cancelled"],
  cancelled: [],
};

export function isStatus(value: unknown): value is Status {
  return typeof value === "string" && value in ALLOWED_TRANSITIONS;
}

export function canTransition(from: Status, to: Status): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}
