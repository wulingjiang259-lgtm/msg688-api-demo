import os
import time

import requests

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
