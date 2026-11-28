---
title: Writing a Reliable SMS Verification Client in Python
---

SMS verification APIs look trivial until you put them behind a retry loop. Then three failure modes appear.

## 1. Retrying a purchase creates duplicate orders

If the call times out after the server created the order, a naive retry buys a second number. Use an idempotency key: one UUID per logical purchase, reused on retry.

## 2. Polling too hard gets you rate limited

Polling every 200 ms is how you get a 429. Use the API's long-poll wait parameter when available, and back off on 429 honouring Retry-After.

## 3. No timeout budget, so the request hangs

Every call needs a timeout and every verification needs a deadline. Structure it as per-request timeout to per-number deadline to per-job budget. When the number deadline hits, mark it failed and move on.

## Skeleton

`python
def verify_once(item_key="openai_2_10"):
    order, crid = buy(item_key)          # idempotent buy
    code = wait_code(order["order_id"], total=90)   # long-poll + deadline
    if not code:
        return {"ok": False, "order_id": order["order_id"], "reason": "no_sms_in_90s"}
    return {"ok": True, "code": code, "order_id": order["order_id"]}
`

Three fields make it debuggable: their order id, your client request id, and the failure reason.

## Operational notes

- Log the raw response body on failure; HTTP 500 alone tells you nothing.
- Number already registered is a platform signal, not a transient error.
- For throughput, batch purchases and poll in parallel with a shared rate limiter.

Endpoints and error codes: [msg688.com/guides/bulk-api.html](https://msg688.com/guides/bulk-api.html).
