---
title: "Crypto Code Red: AI Finds Cracks in Internet Encryption, a Proof Hides Inside a Proof, and Nvidia Misses a Deadline"
date: 2026-12-06T08:30:00-07:00
draft: false
tags:
  [
    "tech news",
    "security",
    "cryptography",
    "openai",
    "anthropic",
    "nvidia",
    "ai",
  ]
---

```
    ┌──────────────────────────────────────┐
    │  🔐  $ openssl s_client --worried     │
    │                                      │
    │  crypto ......... cracks found 🫣    │
    │  coinbase ....... CODE RED 🚨        │
    │  circuits ....... n·(log n)^c ✨     │
    │  doordash ....... breached by bots 🍔│
    │  nvidia 10-Q .... "brb, 5 days" ⏳   │
    │                                      │
    │  the AI found the bug. the bug was   │
    │  the internet.                       │
    └──────────────────────────────────────┘
```

AI models poked holes in the math that keeps your bank login private, another AI quietly solved a 50-year-old problem without telling anyone, and Nvidia asked for an extension on its homework. Grab a coffee. ☕

---

## 🔐 1. AI Found Weak Spots in Internet Crypto. Everyone Is Speed-Running Post-Quantum.

On **Saturday, December 5**, **Anthropic** and **OpenAI** put out a rare **joint statement**: their **unreleased models**, working separately, found **"weaknesses in some of the cryptography that protects the internet."**

![What the labs found, what they say, and what everyone is actually doing](/posts/crypto-code-red/crypto-panic-meter.svg)

- 🤐 **Which crypto?** They won't say. The details aren't being published.
- 😌 **The calm part:** the flaws **don't affect NIST's post-quantum standards** and are **not an immediate threat** to the public.
- 🏛️ They reported it to the **US government**. The **NSA's December 2** call to move to post-quantum crypto *immediately* referenced it.
- 🏃 **The not-so-calm part:** both labs moved their own post-quantum migration up to **H1 2027**.
- 🚨 **Coinbase** CEO Brian Armstrong reportedly told staff the exchange is in **"Code Red"** on post-quantum key upgrades.
- ₿ **Nine Bitcoin Core developers** promised post-quantum proposals by **end of January**. "Not aware of concrete attacks, but the time to act is now."

```
labs:      "no immediate threat 😌"
labs:      *moves own deadline up by years*
coinbase:  "CODE RED"
you:       *quietly checks if your SSH keys are ed25519*
```

**Takeaway for devs:** find out where you use RSA and elliptic-curve key exchange today. Hybrid post-quantum TLS (like **X25519 + ML-KEM**) is already in modern browsers and OpenSSL. Turn it on where you can.

> The quantum computer hasn't arrived yet. The AI that reads crypto papers did. 🤖📜

---

## 🕵️ 2. A 50-Year-Old Problem, Solved by Accident, Hidden in a Footnote

OpenAI recently posted a paper, written by an unreleased model, claiming the **matrix multiplication exponent is 9/4**. Big if true. But the *really* wild part was buried inside it, and OpenAI didn't even flag it.

**Or Zamir** (Tel Aviv University) and **Ryan Williams** (MIT) spotted a lemma that appears to prove a **superlinear Boolean circuit lower bound** for **element distinctness** (a fancy name for "are all these numbers different?"). That's according to **New Scientist**.

![Circuit lower bounds have been stuck at linear for decades](/posts/crypto-code-red/circuit-bound.svg)

- 🧱 **Why people care:** for explicit problems, the best proven bounds have been **linear** (roughly *c · n* gates) since the early **1970s**. Williams called the area *"essentially a black hole for research."*
- ✨ **The new bound:** roughly **n · (log n)^c**. Small on paper, huge for complexity theory. It's a crack in the wall that P vs NP lives behind.
- 🧾 **Status:** Zamir says he's confident in the circuit part. The matrix result is checked in **Lean**. Nothing is **peer reviewed** yet.
- 😅 Zamir also called the paper **"poorly written, long and obfuscated."** Very relatable for a machine-written paper.

```
openai model:  *solves 1970s problem*
openai model:  *mentions it nowhere*
two humans:    "uh, about that lemma?" 👀
```

> We now have AI writing math faster than humans can read it. Proofreaders are the new bottleneck.

---

## 🍔 3. DoorDash Got Breached by AI Tools

**DoorDash** disclosed that attackers used **automated AI tools** to exploit a vulnerability and get into its systems between **October 22 and November 25**.

- 📇 **Taken:** names, emails, phone numbers, and **delivery addresses**.
- 💳 **Not taken:** passwords, full bank details, or card numbers, says DoorDash.
- 🌏 **Where:** users in the **US, Canada, Australia, and New Zealand**. No count of affected users yet.
- 🤖 DoorDash hasn't said *which* tools or what they automated. After Thursday's AWS honeypot story, the pattern is clear: **attackers have agents now too**.

**What to do:** expect smarter phishing texts that know your real address. "Your order is delayed, confirm here 🔗" is about to get very convincing.

---

## ⏳ 4. Nvidia Asks for an Extension

Nvidia **missed its deadline** for the quarterly **10-Q** filing and disclosed **"material weaknesses"** in its internal financial controls.

- 🔎 **Why:** the board's investigation of CEO **Jensen Huang** found senior executives **failed to disclose relationships** required by company policy.
- 🧾 Last year's "our controls are effective" conclusion, and auditor **PwC**'s opinion on it, should **no longer be relied on**.
- ✅ Nvidia says **no restatement** of past financial results is needed.
- 📅 It plans to file within the **5-day extension**, so around **Wednesday, December 9**.
- ⚠️ PwC warned it would have to issue an **adverse opinion** if the weaknesses are still there at fiscal year-end in January.

```
nvidia:  ships 72 GPUs to orbit 🛰️
nvidia:  can't ship one form to the SEC 📄
```

---

## ⚡ Lightning Round

- 🇨🇳 **MiniMax M4:** a **2.74-trillion-parameter** MoE model (**66B active**), **1M-token context**, tuned for **Huawei Ascend** chips. API pricing is about **$0.80 in / $3.10 out** per million tokens. It's billed as open-weight, but the weights aren't public yet.
- 💸 **Baseten** raised a **$3 billion Series G** at up to a **$30B valuation**, led by **Sands Capital** and **Altimeter**. That's more than double its **$13B** mark from **June**. Inference is the new gold rush. ⛏️
- 🎵 **YouTube** will stop paying **fully AI-generated tracks** from **music subscription** revenue, and is adding **"Fully / Partly / No Gen AI"** labels in YouTube Music.

---

## 🧾 TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Crypto | AI found weaknesses in internet crypto; labs race to post-quantum by H1 2027 | 🔐 calm voice, fast feet |
| Circuits | Hidden lemma in an OpenAI paper may beat a 1970s barrier | 🕵️ found by humans |
| DoorDash | AI-assisted breach exposed names, emails, phones, addresses | 🍔 bots order data too |
| Nvidia | Late 10-Q, "material weaknesses" in controls | ⏳ homework extension |
| MiniMax / Baseten | 2.74T model on Huawei chips; $3B for inference | 💸 big numbers day |

Rotate your keys, enable hybrid TLS, and maybe don't click that "order delayed" text. See you tomorrow. 🔑👋
