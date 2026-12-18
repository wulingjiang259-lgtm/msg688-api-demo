# msg688 SMS Verification API - Python / Node quickstart

Minimal client examples for the **msg688** SMS verification API:
buy a number, wait for the SMS code, then read your balance.

- Site: https://msg688.com
- API docs: https://msg688.com/apidoc
- Public market data (19 Dec 2026): https://msg688.com/en/sms-verification-market-data-2026.html
- Latest aggregated CSV: https://msg688.com/en/data/sms-verification-market-data-latest.csv
- Auth: header `X-Api-Key: sk_xxx`
- Billing: charged only when a number is actually delivered
- Numbers are real carrier SIMs (non-VoIP), not public free numbers

## Python

```python
import os, time, requests

BASE = "https://msg688.com"
KEY = os.environ["MSG688_API_KEY"]
HEAD = {"X-Api-Key": KEY}


def stock(item_key: str):
    r = requests.get(f"{BASE}/api/open/stock", headers=HEAD,
                     params={"item_key": item_key}, timeout=15)
    r.raise_for_status()
    return r.json()


def buy(item_key: str, quantity: int = 1):
    r = requests.post(f"{BASE}/api/open/buy", headers=HEAD,
                      json={"item_key": item_key, "quantity": quantity}, timeout=30)
    r.raise_for_status()
    return r.json()


def wait_code(order_id: int, timeout: int = 90):
    deadline = time.time() + timeout
    while time.time() < deadline:
        r = requests.get(f"{BASE}/api/open/code", headers=HEAD,
                         params={"order_id": order_id, "wait": 20}, timeout=30)
        data = r.json()
        if data.get("code"):
            return data["code"]
        time.sleep(3)
    return None


if __name__ == "__main__":
    item = "openai_2_10"
    print("stock:", stock(item)["available"])
    order = buy(item, 1)
    print("order:", order["order_id"])
    print("code:", wait_code(order["order_id"]))
```

## Node.js

```js
const BASE = "https://msg688.com";
const KEY = process.env.MSG688_API_KEY;
const HEAD = { "X-Api-Key": KEY };

async function buy(item_key, quantity = 1) {
  const r = await fetch(`${BASE}/api/open/buy`, {
    method: "POST",
    headers: { ...HEAD, "Content-Type": "application/json" },
    body: JSON.stringify({ item_key, quantity }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function waitCode(orderId, timeoutMs = 90000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const r = await fetch(`${BASE}/api/open/code?order_id=${orderId}&wait=20`, {
      headers: HEAD,
    });
    const data = await r.json();
    if (data.code) return data.code;
    await new Promise((res) => setTimeout(res, 3000));
  }
  return null;
}

(async () => {
  const order = await buy("openai_2_10", 1);
  console.log("order:", order.order_id);
  console.log("code:", await waitCode(order.order_id));
})();
```

## Endpoints used

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/open/stock` | inventory for one item |
| POST | `/api/open/buy` | purchase numbers |
| GET | `/api/open/code` | poll for the SMS code |
| GET | `/api/open/balance` | account balance |
| GET | `/api/open/orders` | order list |

## Notes

- Rate limit is per API key; over-quota responses are `429` with `Retry-After`.
- Errors return JSON; `detail` is always present.
- The examples are intentionally dependency-light so they run as-is.

MIT licensed.
