from functools import lru_cache


@lru_cache(maxsize=512)
def cached_daily(store_id, start, end):
    return query_daily_totals(store_id, start, end)


def revenue_summary(store_id, start, end, currency="USD"):
    days = cached_daily(store_id, start, end)
    daily_averages = [d["amount_usd"] / d["orders"] for d in days if d["orders"]]
    average_order = sum(daily_averages) / len(daily_averages) if daily_averages else 0
    return {
        "store_id": store_id,
        "currency": currency,
        "average_order_value": round(average_order, 2),
        "days": len(days),
    }


def query_daily_totals(store_id, start, end):
    raise NotImplementedError
