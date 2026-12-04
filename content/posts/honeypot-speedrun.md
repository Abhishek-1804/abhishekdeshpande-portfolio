---
title: "Honeypot Speedrun: An AI Agent Breaks In in 13 Minutes, OpenAI Misses, and Google Turns Doodles into Games"
date: 2026-12-04T00:45:00-07:00
draft: false
tags:
  [
    "tech news",
    "security",
    "ai agents",
    "openai",
    "anthropic",
    "google",
    "deepseek",
    "open source",
  ]
---

```
    ┌──────────────────────────────────────┐
    │  🍯  $ tail -f /var/log/honeypot      │
    │                                      │
    │  00:00.000  agent connected          │
    │  00:00.348  creds stolen 🔑          │
    │  12:42.000  94 actions. bye 👋       │
    │                                      │
    │  openai q4 ......... -20% vs plan 📉 │
    │  nasdaq-100 ........ +ANT 📈         │
    │  pillowfort ........ sketch → game 🎮│
    │                                      │
    │  the bots are hacking the bots now   │
    └──────────────────────────────────────┘
```

AWS caught an AI agent robbing a fake server faster than you can make coffee, OpenAI had a rough Thursday, and Google wants you to draw your next video game. Let's go. 🏃

---

## 🍯 1. AWS Set a Trap. An AI Agent Walked Right In.

AWS runs a giant network of fake servers called **MadPot**. They exist only to get attacked, so AWS can watch. At re:Invent, CISO **Amy Herzog** shared what they saw this year.

![Timeline of the suspected AI agent intrusion, and 800% vs 80% attack growth](/posts/honeypot-speedrun/honeypot-timeline.svg)

- 🎭 **The bait:** a fake **MCP server** (the plug-in standard AI agents use for tools). Its fake tools offered cloud credentials and command execution.
- ⚡ **The speed:** the intruder grabbed credentials in **348 milliseconds**. It then ran **94 actions** in **12.7 minutes**.
- 🤖 **Who did it?** AWS thinks it was an **autonomous AI agent**, not a person typing. It rates its confidence as **"moderate"**, not proven.
- 📈 **The trend:** attempts to exploit **AI software** grew about **800%** from Q1 to Q3 2026. For everything else, it was about **80%**.

```
attacker:   "please list available tools"
honeypot:   "get_cloud_credentials()"
attacker:   "don't mind if I do" 🔑
honeypot:   *writes everything down* 📝
```

**Takeaway:** if you run an MCP server, treat every tool like a public API. Least privilege, short-lived credentials, and logs. Lots of logs.

> AI agents now have the same problem as humans: they can't resist a free credential.

---

## 📉 2. OpenAI Is Behind Its Own Q4 Target

The **Wall Street Journal** reports that OpenAI is running **behind its internal revenue goal** for the fourth quarter.

- 💵 It ended November at about **$50 billion** in annualized revenue. That's roughly **20% below** plan.
- 🐢 Growth has **stalled since the end of Q3**, per the report.
- 🤔 Several outlets blame a **lukewarm response to GPT-6.2**.
- 🌏 AI stocks slid worldwide. **SoftBank** fell about **8.8%**.

**Fair caveats:** Reuters couldn't immediately verify the report, and OpenAI is still growing. "$50B a year" is a strange thing to call a bad month. 😅 But with an IPO planned for next year, investors care about the target, not just the number.

```
2023:  "can AI make money?"
2026:  "can AI make *enough* money, *on schedule*?"
```

---

## 📈 3. Meanwhile: Anthropic Joins the Nasdaq-100

Same day, very different vibe. Nasdaq says **Anthropic** (ticker **ANT**) will join the **Nasdaq-100** before the market opens on **Monday, December 21**.

- 🏃 It's getting in through **Fast Entry**, a rule for big new listings. The IPO was only about a month ago.
- ⚖️ Expected index weight: about **0.8%**.
- 💸 **JPMorgan** estimates index funds will need to buy **more than $12 billion** of the stock.
- 🔓 A lock-up on about **303 million shares** reportedly ends **December 15**. Some early holders can start selling then.

> Your index fund is about to own a little bit of Claude. Hi. 👋

---

## 🎮 4. Google's Pillowfort: Draw a Game, Then Play It

**Google Labs** launched **Pillowfort**, an experimental web app for making **2D and 3D games** with **Gemini 4**.

- ✏️ **Start anywhere:** type an idea, upload a sketch, or **remix** someone else's game.
- 🧭 It asks you guided questions about gameplay, mechanics, the player, and art style. Or skip that and upload your own art.
- ⏸️ **The fun part:** pause the game and **circle, sketch, or drop comments** right on the screen to tell the AI what to change.
- 🔗 Share with a link, let others remix it, or **export a zip**.
- 🤝 Built with indie studios including **ustwo**, the studio behind Monument Valley.

```
you:         *draws a stick figure and a rock*
pillowfort:  "platformer? roguelike? soulslike?"
you:         "yes"
pillowfort:  🎮 *game loads*
```

> Every kid who ever drew a game level on graph paper just got their revenge.

---

## 🚪 5. DeepSeek Adds a Gate to Its Open Weights

**DeepSeek**, the lab behind some of the most popular open-weight models, published a new **AI Systemic Risk Management Policy**. In short: its *most powerful* models won't automatically be free to download anymore.

![DeepSeek's release gate: frontier-level models need a documented safety margin to ship as open weights](/posts/honeypot-speedrun/deepseek-release-gate.svg)

- 🔎 Each new model is tested in **four risk areas**: cyber offense, chem/bio, manipulation, and loss of control.
- 🔓 Testing happens with **server-side safeguards turned off**, since downloaded weights don't have any.
- 🧱 If a model is **frontier-level** in a risk area, it ships as open weights **only with a documented safety margin**.
- 📦 **Nothing is being taken away.** **V4** and **V4.1 Flash** stay downloadable under the **MIT license**.

**What it means for you:** if you self-host, the next big DeepSeek model might be **API-only at first**. Plan for that.

> Open weights aren't going away. They just got a bouncer. 🕴️

---

## ⚡ Lightning Round

- 🧠 **Trainium4:** AWS now says its next chip will have **10x the FP4 compute** of Trainium3 (up from a 6x goal), plus **5x memory bandwidth**. Due **2H 2027**. A new inference variant, **Trainium3SR**, is in limited preview.
- 🏗️ **TeraWulf** is reportedly seeking about **$5 billion** in debt for a **Kentucky data center** leased to Anthropic.
- 🏛️ **Jensen Huang** is back in the news. He testified that Nvidia **can't reliably track its chips** once customers resell them.
- 🎰 **re:Invent** wraps up **today**. See you next year, Vegas. 🎲

---

## 🧾 TL;DR

| Story | What happened | Vibe |
|---|---|---|
| MadPot | Suspected AI agent: creds in 348 ms, 94 actions in 12.7 min | 🍯 bots hacking bots |
| OpenAI | ~$50B run rate, ~20% under Q4 plan (WSJ) | 📉 rough Thursday |
| Anthropic | Joins the Nasdaq-100 on Dec 21, ~$12B in index buying | 📈 new kid on the index |
| Pillowfort | Google Labs app: sketch, chat, and doodle your way to a game | 🎮 graph paper, upgraded |
| DeepSeek | Frontier models need a safety margin to go open-weight | 🚪 open, with a bouncer |

Somewhere, a honeypot is waiting for its next visitor. Probably another bot. 🤖🍯
