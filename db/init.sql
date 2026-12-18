CREATE TABLE deliveries (
  id            SERIAL PRIMARY KEY,
  code          TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  address       TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'assigned', 'in_transit', 'delivered', 'cancelled')),
  eta_minutes   INTEGER,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE delivery_events (
  id          SERIAL PRIMARY KEY,
  delivery_id INTEGER NOT NULL REFERENCES deliveries (id),
  status      TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_delivery_events_delivery ON delivery_events (delivery_id);

INSERT INTO deliveries (code, customer_name, address, status, eta_minutes)
SELECT
  'DLV-' || lpad(g::text, 4, '0'),
  'Cliente ' || g,
  'Calle ' || g || ', Ciudad de México',
  (ARRAY['pending', 'assigned', 'in_transit', 'delivered', 'cancelled'])[1 + (g % 5)],
  10 + ((g * 7) % 50)
FROM generate_series(1, 25) AS g;

INSERT INTO delivery_events (delivery_id, status, created_at)
SELECT id, 'pending', created_at - interval '2 hours' FROM deliveries;

INSERT INTO delivery_events (delivery_id, status, created_at)
SELECT id, status, created_at - interval '1 hour' FROM deliveries WHERE status <> 'pending';
