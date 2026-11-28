const BASE = "https://msg688.com";
const KEY = process.env.MSG688_API_KEY;
const HEAD = { "X-Api-Key": KEY };

async function stock(item_key) {
  const r = await fetch(\/api/open/stock?item_key=\, { headers: HEAD });
  if (!r.ok) throw new Error(HTTP \);
  return r.json();
}

async function buy(item_key, quantity = 1) {
  const r = await fetch(\/api/open/buy, {
    method: "POST",
    headers: { ...HEAD, "Content-Type": "application/json" },
    body: JSON.stringify({ item_key, quantity }),
  });
  if (!r.ok) throw new Error(HTTP \);
  return r.json();
}

async function waitCode(orderId, timeoutMs = 90000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const r = await fetch(\/api/open/code?order_id=\&wait=20, { headers: HEAD });
    const data = await r.json();
    if (data.code) return data.code;
    await new Promise((res) => setTimeout(res, 3000));
  }
  return null;
}

(async () => {
  console.log("stock:", (await stock("openai_2_10")).available);
  const order = await buy("openai_2_10", 1);
  console.log("order:", order.order_id);
  console.log("code:", await waitCode(order.order_id));
})();