WITH unioned AS (
  SELECT order_id, store_id, currency, amount, created_at, updated_at, 'web' AS channel FROM staging.web_orders
  UNION ALL
  SELECT order_id, store_id, currency, amount, created_at, updated_at, 'app' AS channel FROM staging.app_orders
),
latest AS (
  SELECT *
  FROM unioned
  QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) = 1
)
SELECT
  l.order_id,
  l.store_id,
  l.channel,
  l.amount * fx.rate_to_usd AS amount_usd,
  DATE(l.created_at) AS order_date
FROM latest AS l
INNER JOIN ref.fx_daily AS fx
  ON fx.currency = l.currency
 AND fx.day = DATE(l.created_at);
