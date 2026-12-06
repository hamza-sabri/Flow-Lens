SELECT
  o.order_id,
  o.store_id,
  s.region,
  o.currency,
  o.amount,
  o.created_at,
  o.updated_at
FROM raw.web_orders AS o
INNER JOIN dim.stores AS s
  ON s.store_id = o.store_id
WHERE o.created_at >= CURRENT_DATE - INTERVAL '1 day'
  AND o.status <> 'test';
