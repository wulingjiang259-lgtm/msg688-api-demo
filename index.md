---
title: msg688 SMS Verification API - Examples and Guides
---

Minimal, runnable examples for the [msg688](https://msg688.com) SMS verification API: buy a US carrier number, poll for the verification code, release or renew it.

## Articles

- [Receiving SMS Verification Codes with a US Number](articles/us-number-verification.md)
- [Writing a Reliable SMS Verification Client in Python](articles/reliable-python-client.md)

## Quick API sketch

Three calls do the work: check stock, buy a number, poll for the code.

Docs: <https://msg688.com/guides/bulk-api.html>

## Why carrier numbers

VoIP and public free numbers are rejected by most platforms. Carrier SIM numbers pass number-type checks and can be renewed on the same number, which is what keeps 2FA and account recovery working.
