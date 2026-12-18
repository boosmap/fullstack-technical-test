export const STATUSES = ["pending", "assigned", "in_transit", "delivered", "cancelled"] as const;

export type Status = (typeof STATUSES)[number];

export interface Delivery {
  id: number;
  code: string;
  customerName: string;
  address: string;
  status: Status;
  etaMinutes: number | null;
  createdAt: string;
}

export function applyStatusChange(list: Delivery[], id: number, status: Status): Delivery[] {
  const target = list.find((delivery) => delivery.id === id);
  if (target) {
    target.status = status;
  }
  return list;
}
