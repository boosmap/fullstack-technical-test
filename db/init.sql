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

-- Inconsistent data for the SQL task (see ISSUES.md, section 7).
INSERT INTO deliveries (code, customer_name, address, status, eta_minutes, created_at) VALUES
  ('DLV-0026', 'Cliente 26', 'Calle 26, Ciudad de México', 'delivered',  25, now() - interval '5 hours'),
  ('DLV-0027', 'Cliente 27', 'Calle 27, Ciudad de México', 'pending',    30, now() - interval '5 hours'),
  ('DLV-0028', 'Cliente 28', 'Calle 28, Ciudad de México', 'delivered',  18, now() - interval '5 hours'),
  ('DLV-0029', 'Cliente 29', 'Calle 29, Ciudad de México', 'cancelled',  40, now() - interval '5 hours'),
  ('DLV-0030', 'Cliente 30', 'Calle 30, Ciudad de México', 'pending',    22, now() - interval '5 hours');

INSERT INTO delivery_events (delivery_id, status, created_at)
SELECT d.id, e.status, d.created_at + e.delta
FROM deliveries d
JOIN (VALUES
  ('DLV-0026', 'pending',    interval '0 minutes'),
  ('DLV-0026', 'assigned',   interval '20 minutes'),
  ('DLV-0026', 'in_transit', interval '50 minutes'),
  ('DLV-0027', 'pending',    interval '0 minutes'),
  ('DLV-0027', 'assigned',   interval '15 minutes'),
  ('DLV-0028', 'pending',    interval '0 minutes'),
  ('DLV-0028', 'delivered',  interval '45 minutes'),
  ('DLV-0028', 'in_transit', interval '90 minutes'),
  ('DLV-0029', 'pending',    interval '0 minutes'),
  ('DLV-0029', 'cancelled',  interval '30 minutes'),
  ('DLV-0029', 'assigned',   interval '60 minutes')
) AS e (code, status, delta) ON e.code = d.code;
-- DLV-0030 has no events on purpose.
