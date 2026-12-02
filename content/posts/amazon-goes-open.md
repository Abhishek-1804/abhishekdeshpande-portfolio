---
title: "Amazon Goes Open: A Free 1.1T Model, a Math Leash for Agents, and Altman on AWS's Stage"
date: 2026-12-02T00:45:00-07:00
draft: false
tags:
  [
    "tech news",
    "aws",
    "ai",
    "open source",
    "ai agents",
    "openai",
    "security",
  ]
---

```
    ┌──────────────────────────────────────┐
    │  🎰  re:Invent // keynote recap       │
    │                                      │
    │  git clone ergo ....... 1.1T params  │
    │  greenlight ........... 🚦 math cop   │
    │  athena --engine ...... 🦆 duckdb     │
    │  guest star ........... sam altman   │
    │                                      │
    │  what happens in vegas gets          │
    │  pushed to hugging face 🤗           │
    └──────────────────────────────────────┘
```

Yesterday's keynote at AWS re:Invent was a big one. Amazon gave away a giant model, put a seatbelt on AI agents, swapped out Athena's engine, and brought Sam Altman on stage. Let's go. 🚀

---

## 🧠 1. Amazon Ergo: A 1.1-Trillion-Parameter Model You Can Download

Amazon released **Ergo**, its **first open-weight model** built in-house. "Open-weight" means you can download the actual model, not just call an API.

- 🧮 **Size:** **1.1 trillion parameters**, mixture-of-experts. Only **55B** are active per token, so it's cheaper to run than it sounds.
- 📜 **Context:** **1M tokens** in, about **128K** out.
- 🎯 **Built for:** coding and AI agents.
- 💵 **Bedrock price:** **$1** in / **$3** out per 1M tokens. Cached input is just **$0.03**.
- ⚡ **Speed:** **400+ tokens/sec** on Trainium3. **Ergo Turbo** (on the new **Trainium3SR** chip) does about **2,200 tokens/sec**. Turbo is a limited preview, and its price isn't set yet.

![Ergo vs Kimi K3.1 Pro, vendor-reported coding scores](/posts/amazon-goes-open/ergo-vs-kimi.svg)

So Ergo wins on **Amazon's own test**, but **Kimi** wins on the other two. Amazon's Peter DeSantis was honest about it: Ergo is *"not quite as good as the latest generation of closed-weight models, but it's close."*

**Why it matters:** Many companies are worried that new rules could block **Chinese open models** like Kimi. Ergo gives them an American option they can run on their own servers. 🇺🇸

**The fine print** 🧾

- ✅ Commercial use is OK under the **Amazon Ergo Open-Weights License**.
- ⚠️ If your company makes **over $20M** in revenue and sells **hosted access** to the model, you need a separate deal with Amazon.
- 🛡️ Bedrock gives you **IP protection** for outputs. The weights you download yourself don't come with it.

```bash
huggingface-cli download Amazon-FMR/Ergo   # bring a LOT of GPUs 🔥
```

> Amazon spent years renting you other people's models. Now it's giving one away.

---

## 🚦 2. Greenlight: Math That Keeps AI Agents in Line

AI agents can now run code, move money, and email customers. The scary question: **what stops one from breaking your rules?**

AWS's answer is **Greenlight** (preview). You write rules in plain English. Greenlight turns them into code and **checks them with math**. Then it blocks any tool call that breaks a rule.

![How AWS Greenlight checks agent tool calls](/posts/amazon-goes-open/greenlight-gate.svg)

The key part: the gate runs **outside the agent**. A smart (or tricked) agent can't talk its way past it or rewrite the rules. 🔒

- 🧰 Works with **Claude Code**, **Codex**, and **Kiro**.
- 📝 Rules use **Dogwood**, a new open-source policy language. A rule can look at **earlier calls in the same session**.
- 🏢 **Delta**, **Salesforce**, **ServiceNow**, and **Accenture** are trying it out.
- 💵 No price for Greenlight itself yet. You pay for what it runs on (gateway, logs, S3).

```
agent:      "refund $9,000 to this nice stranger 🙂"
greenlight: "rule #4: refunds ≤ $500. denied. 🚫"
agent:      "but what if I ask really politely?"
greenlight: "I'm a math proof. I don't do polite." 🧮
```

**Catch:** the proof only covers **the rules you wrote**. Forget a rule, and Greenlight won't save you.

> Prompts are suggestions. Greenlight is a locked door.

---

## 🦆 3. Athena Now Runs on DuckDB

**DuckDB** is the small, fast database that developers love for analytics on a laptop. Now AWS is putting it inside **Amazon Athena** (preview).

- ⚡ Up to **2x faster** and up to **50% cheaper** on queries that scan **100 GB+**, compared to Athena engine v3.
- 🧊 Adds **Apache Iceberg v3** support.
- 📅 Full release planned for **2027**.

```sql
SELECT vibe, COUNT(*) FROM devs_at_reinvent GROUP BY vibe;
-- 🦆 quack: query done, half the bill
```

> The little laptop database just got a cloud-sized promotion.

---

## 🤝 4. Sam Altman Shows Up at Amazon's Party

OpenAI's CEO, at Amazon's own conference. **Sam Altman** joined AWS CEO **Matt Garman** on stage, and the topic was **AI for cybersecurity**.

- 🔐 **GPT-6 Cyber** is now on **Amazon Bedrock** for eligible customers.
- 📅 OpenAI's future cyber models will launch on Bedrock **the same day** they launch at OpenAI, starting with **GPT-6.2 Cyber**.
- 💰 Up to **$25M in AWS credits** for defenders. Reports say that's about **$50K per eligible company** in essential services, and the credits expire **March 31, 2027**.
- 🏦 Altman said **JPMorgan Chase's** security team already uses the models on Bedrock to find bugs in its own software.

```
on stage:   matt 🤝 sam
audience:   "wait, which keynote is this?" 🤔
microsoft:  👀
```

> The best way to fight AI hackers? Apparently, with AI hackers on your side.

---

## ⚡ Lightning Round

- 🔍 **Google** will let you **keep your Search history on** but **opt out of AI training**. It covers future Search, Maps, and Shopping activity. It's rolling out over the next few months at `myactivity.google.com/search-services/settings`. **Catch:** your old history can still be used unless you delete it.
- 🔑 **Meta's Muse Charm**, a keychain-sized AI gadget, ships this month. The Information reports a price of about **$300** with up to **12 months of free Verizon 5G**. Meta hasn't confirmed the price.
- 🤖 AWS's new **Kiro Developer Agent** can now handle **full pull requests across multiple repos** on its own.
- 🧱 Garman says **Trainium4** is beating AWS's own forecasts. Its servers should reach production in the **second half of 2027**.

---

## 🧾 TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Amazon Ergo | Free 1.1T open-weight coding model, $1/$3 on Bedrock | 🧠 America's open-model answer |
| Greenlight | Math-checked rules block bad agent tool calls | 🚦 seatbelt for agents |
| Athena + DuckDB | Up to 2x faster, up to 50% cheaper (preview) | 🦆 quack quack |
| Altman at AWS | GPT-6 Cyber on Bedrock + $25M in credits | 🤝 frenemies, now friends |
| Google opt-out | Keep history, skip AI training | 🔍 finally |

Three more days of re:Invent to go. Somewhere in Vegas, a DuckDB duck is winning at blackjack. 🦆🃏
