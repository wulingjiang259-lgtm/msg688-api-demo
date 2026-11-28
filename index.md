# msg688 SMS Verification API — Examples & Guides# msg688 SMS Verification API — Examples & Guides

Minimal, runnable examples for the [msg688](https://msg688.com) SMS verification API: buy a US carrier number, poll for the code, release or renew it.

## Articles

- [Receiving SMS Verification Codes with a US Number in 2026](articles/us-number-verification.md)
- [Writing a Reliable SMS Verification Client in Python](articles/reliable-python-client.md)
- [Why ChatGPT, Google and WhatsApp Reject Your Virtual Number](articles/why-virtual-numbers-fail.md)
- [Amazon Verification Numbers: A Practical Checklist](articles/amazon-verification-checklist.md)
- [The Cost Math of Renting a US Number](articles/us-number-cost-math.md)

## Quick API sketch

`python
import os, time, requests
BASE = "https://msg688.com"
HEAD = {"X-Api-Key": os.environ["SMS_API_KEY"]}
order = requests.post(f"{BASE}/api/open/buy", headers=HEAD, json={"item_key": "openai_2_10", "quantity": 1}).json()
`

Docs: <https://msg688.com/guides/bulk-api.html>
