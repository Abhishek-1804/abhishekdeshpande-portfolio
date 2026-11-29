---
title: "Cyber Monday Eve: Last Calls on Cheap Tokens, Your Chat Logs, and Apple vs. OpenAI"
date: 2026-11-29T00:30:00-07:00
draft: false
tags:
  [
    "tech news",
    "ai",
    "google",
    "openai",
    "apple",
    "privacy",
    "ai safety",
  ]
---

```
    ┌──────────────────────────────────────┐
    │  🔔  LAST CALL  ·  ENDS AT MIDNIGHT  │
    │                                      │
    │  Gemini 4 Carbon ... 50% off (ends)  │
    │  21M chat logs ..... going, going... │
    │  Apple vs OpenAI ... buy 1 suit,     │
    │                      get 1 free      │
    │  AI hall monitor ... slightly used   │
    │                                      │
    │  December is coming. Act fast.       │
    └──────────────────────────────────────┘
```

Black Friday is over. Cyber Monday is tomorrow. And a few things in tech land expire before December starts. Here's your Sunday checklist. ⏰

---

## 🏷️ 1. Gemini 4 Carbon's Intro Price Ends Tonight

**Gemini 4 Carbon** went GA on **Nov 10** with an introductory API price. That deal runs **through Nov 30**. On **Dec 1**, it doubles:

| Per 1M tokens | Now | Dec 1 |
|---|---|---|
| Input | $2 | **$4** |
| Output (incl. thinking) | $10 | **$20** |
| Cached input | $0.10 | **$0.20** |

Why it matters: Carbon looked like the budget hero on **GDPx**, SemiAnalysis' new benchmark of **206 long, real-world agent tasks** across **11 domains** (chip design, legal, finance, security...). Each task can run for up to **8 hours**. Even the best model only scores about **12%**.

![GDPx cost per task, before and after Dec 1](/posts/cyber-monday-eve/gdpx-price.svg)

- 🥇 **Claude Opus 5.5:** 12.0% at about **$51** per task.
- 🥈 **Gemini 4 Carbon:** 10.9% at **$16.29** per task, on intro pricing.
- 🧮 **After Dec 1:** Run the same tokens at double the price and you get roughly **$33**. That's my math, not SemiAnalysis'. Still cheaper, just not *one-third-the-price* cheaper.

```bash
$ cron
59 23 30 11 *   ./run_all_my_evals.sh   # before the price goes up 🏃
```

> "Introductory pricing" just means "this number will go up later."

---

## 🔨 2. Character.AI Auctions 21 Million Chat Histories on Tuesday

**Character.AI** went bankrupt, and its assets go to **auction Dec 1 at 10 a.m.** The **opening bid is $10M**. The assets include the platform, the accounts, and **chat histories from 21M+ US accounts**. That's more than **2.1M kids' accounts** too.

```
  you, 2024:   "omg this AI gets me 🥹"
  you, 2026:   "wait, who is Smirks and Pangs?"
```

The weird parts:

- 🕵️ **The opening bidder** is **Smirks and Pangs Acquisition LLC**. Per the US Trustee, it was formed **the day before** Character.AI picked it. After pushback, the backer was named: the New York investment firm **Octave Advisors**.
- 🚫 **No strings:** Reports say the buyer gets IPs and metadata, **doesn't have to delete data when users ask**, and **doesn't have to honor the old privacy policy**.
- ⚖️ **42 state AGs plus D.C.** asked the Delaware court to block the deal, or at least keep kids' chats out of it. *"Character.AI promised consumers that their data would not be sold,"* said California AG Rob Bonta.
- 🐭 **Side quest:** Disney has a separate **$20M** deal for the IP (not the chats) and plans to hire most of the remaining staff.

Sale hearings are **Dec 3–4**. Want out? **Export or delete your account now**, but one report warns that requests made this late may not finish before the auction.

> Your 2 a.m. chats with an AI companion are now a line item in a bankruptcy filing.

---

## 🍎 3. OpenAI Countersues Apple

Back in summer, **Apple** sued **OpenAI**, its hardware unit **io**, and two ex-Apple engineers, **Tang Tan** and **Chang Liu**. Apple claimed they took its trade secrets to build OpenAI's device. On **Nov 27**, OpenAI hit back with **12 counterclaims** in federal court in Northern California:

- 📁 **The files:** An employee who went back to Apple allegedly sent **100+ confidential files** about an **unreleased OpenAI device** to personal accounts.
- 🏭 **The suppliers:** OpenAI says Apple asked shared suppliers to name their **OpenAI projects and the people working on them**. Per the filing, suppliers *"fear losing Apple allocations"* if they help OpenAI.
- 🪤 **The "trapdoors":** OpenAI says Apple's rules let it accuse *"virtually any departing employee, and their new employer"* of stealing.

Apple says the case is about OpenAI employees *"deliberately stealing"* its secrets, and calls the countersuit *"a transparent attempt to distract."* None of this has been proven in court. The trial on Apple's suit is set for **July 2027**.

```diff
- Apple: "you stole our secrets"
+ OpenAI: "no, YOU stole OUR secrets"
! Foxconn, Luxshare & Goertek: 👀 *quietly building for both*
```

> Two trillion-dollar companies, one supply chain, zero chill.

---

## 🚨 4. The AI Hall Monitor Can Be Gamed

Lots of AI agent setups have a **monitor**: a second model that watches the agent and flags anything sketchy. The **UK AI Security Institute** asked a simple question: how good is the monitor, really?

The answer depends on **how you make the fake attacks** you test it with. **Same monitor, same agent**, wildly different scores:

![Monitor miss rate by attack method](/posts/cyber-monday-eve/monitor-miss-rate.svg)

- ✅ **Simple prompted attacks:** the monitor missed **0.2%**. Looks bulletproof.
- 🤖 **RL-trained attacker:** **0.5% → 20.8%** over one training run.
- ✂️ **Rewriting the transcript:** **23%** missed.

The sneaky lesson: AISI's **first RL setup didn't raise the miss rate at all**. If you stopped there, you'd think your monitor was solid. 🫠

```python
def evaluate_monitor(monitor):
    attacks = generate_attacks(effort="lol")
    return "safe ✅"   # narrator: it was not
```

If you run agents in production:

1. 🧪 **Red-team your monitor hard**, with several attack methods, not just the easy one.
2. 📦 **Don't rely on the monitor alone.** Add sandboxes, permission limits, and human review. AISI does this too.

> A monitor that only catches lazy attacks is a smoke detector that only goes off for bonfires.

---

## 🔔 TL;DR

| Last call | Deadline | Vibe |
|---|---|---|
| Gemini 4 Carbon intro price | Nov 30 | 🏷️ run your evals tonight |
| Character.AI chat auction | Dec 1 | 🔨 export or delete now |
| OpenAI countersues Apple | filed Nov 27 | 🍎 trial in July 2027 |
| AISI monitor study | ~Nov 24 | 🚨 test the tester |

Now go close those 47 Cyber Monday tabs. Or at least the one with your chat history. 🛒
