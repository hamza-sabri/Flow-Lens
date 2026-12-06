import json
from datetime import datetime, timezone


def parse_event(line):
    event = json.loads(line)
    return {
        "order_id": event["id"],
        "store_id": event.get("store"),
        "currency": event.get("currency", "USD"),
        "amount": int(event["total"]),
        "created_at": datetime.fromtimestamp(event["ts"], tz=timezone.utc),
        "updated_at": datetime.fromtimestamp(event.get("updated_ts", event["ts"]), tz=timezone.utc),
    }


def load_app_orders(lines):
    rows = []
    for line in lines:
        try:
            rows.append(parse_event(line))
        except (KeyError, ValueError):
            continue
    return rows
