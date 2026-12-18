import { Delivery, Status } from "./deliveries";

export async function fetchDeliveries(): Promise<Delivery[]> {
  const response = await fetch("/api/deliveries?page=1&limit=50");
  if (!response.ok) {
    throw new Error(`Error al cargar entregas (${response.status})`);
  }
  const body = await response.json();
  return body.data as Delivery[];
}

export async function updateStatus(id: number, status: Status): Promise<void> {
  const response = await fetch(`/api/deliveries/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? `Error al actualizar (${response.status})`);
  }
}
