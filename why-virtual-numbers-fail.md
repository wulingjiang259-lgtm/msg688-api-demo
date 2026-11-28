**Title**: Why ChatGPT, Google, and WhatsApp Reject Your Virtual Number (and What Passes)

**Tags**: privacy, sms, verification, security

**Body**:

You bought a cheap virtual number, entered it, and got one of these:

- "This phone number cannot be used"
- "We couldn't verify your number"
- The code arrives, the account works — and then it's locked two days later

None of these are random. They come from number-type detection. Here's what's actually being checked.

### Signals the platforms look at

**1. Number type (VoIP vs carrier).** Carriers publish number-range metadata. Platforms buy it. If the range belongs to a VoIP provider, high-risk signups get rejected before the SMS is even sent.

**2. Range reputation.** Some ranges are known to be used for bulk registration. Even legitimate carrier numbers from a heavily-abused range get extra scrutiny.

**3. Recent assignment history.** A number that verified eleven accounts this month is a red flag. This is why "reused" numbers fail — the platform remembers.

**4. IP and number geography.** A US number with an IP from another continent is the single most common reason for a "verify later" hold.

**5. Behavioral signals after signup.** Logging in from three countries in a day will get the account limited regardless of how good the number was.

### What passes the checks

Concretely, in 2026, what worked in my testing:

| Check | Result |
|---|---|
| US carrier number, non-VoIP, fresh range | passes Google, Amazon, WhatsApp |
| US carrier number, reused across accounts | fails on second use |
| VoIP number | fails Google/Amazon, sometimes works on low-risk sites |
| Public free number | fails almost everywhere |
| Carrier number + matching IP region | best pass rate |

### The "works then gets locked" case

This is the most confusing outcome: registration succeeds, then the account is limited. Usually it means the platform allowed the signup but flagged the number for review — often because the same range was recently used for abuse. Changing to a different range is more effective than retrying.

### Practical checklist

1. Use a carrier number, not a virtual one.
2. Use it for **one** account on that platform.
3. Match your IP region to the number's region.
4. Don't sign up for 5 services in 10 minutes from the same number.
5. If the platform offers a "keep this number" renewal, take it — losing it locks you out of recovery later.

### Where to get carrier numbers

Two options: a local SIM (impractical if you're not in that country), or a rental service that resells carrier numbers. I use [msg688](https://msg688.com) for US numbers — the important part is that the numbers are carrier SIMs, not VoIP, and that they can be renewed on the same number. Their explanation of why they avoid VoIP is at [msg688.com/guides/real-sim-vs-virtual.html](https://msg688.com/guides/real-sim-vs-virtual.html).

Whatever you use, check the number type first. That's the variable that decides most of the outcome.

---
