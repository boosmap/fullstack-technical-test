import { useEffect, useState } from "react";
import { fetchDeliveries, updateStatus } from "./api";
import { applyStatusChange, Delivery, Status, STATUSES } from "./deliveries";

export function App() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDeliveries()
      .then(setDeliveries)
      .catch((err: Error) => setError(err.message));
  }, []);

  async function handleStatusChange(id: number, status: Status) {
    try {
      await updateStatus(id, status);
      setDeliveries(applyStatusChange(deliveries, id, status));
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main style={{ fontFamily: "sans-serif", margin: "2rem auto", maxWidth: 800 }}>
      <h1>Seguimiento de entregas</h1>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <table width="100%" cellPadding={6}>
        <thead>
          <tr>
            <th align="left">Código</th>
            <th align="left">Cliente</th>
            <th align="left">ETA (min)</th>
            <th align="left">Estado</th>
          </tr>
        </thead>
        <tbody>
          {deliveries.map((delivery) => (
            <tr key={delivery.id}>
              <td>{delivery.code}</td>
              <td>{delivery.customerName}</td>
              <td>{delivery.etaMinutes ?? "-"}</td>
              <td>
                <select
                  value={delivery.status}
                  onChange={(event) => handleStatusChange(delivery.id, event.target.value as Status)}
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
