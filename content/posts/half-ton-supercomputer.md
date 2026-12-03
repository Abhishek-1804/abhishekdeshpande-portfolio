---
title: "Half-Ton Supercomputer: Nvidia Heads to Orbit, a $1.2B 'Seed', and Git Branches for Your Database"
date: 2026-12-03T00:45:00-07:00
draft: false
tags:
  [
    "tech news",
    "nvidia",
    "spacex",
    "ai",
    "aws",
    "startups",
    "databases",
  ]
---

```
    ┌──────────────────────────────────────┐
    │  🛰️  $ uptime --location=orbit         │
    │                                      │
    │  kyber-galaxy ....... ~500 kg, LEO   │
    │  discovery-loop ..... $1.2B "seed"   │
    │  aurora branch ...... 1 per agent 🌿 │
    │  project-c2 ......... ~800 bugs 🐛   │
    │                                      │
    │  the cloud is moving to actual       │
    │  space. latency: astronomical 🌌     │
    └──────────────────────────────────────┘
```

The cloud wants to leave the planet, a few Google legends raised a "seed" round the size of a Series D, and AWS gave every AI agent its own copy of your database. Buckle up. 🚀

---

## 🛰️ 1. Nvidia Puts a Supercomputer on a Diet (and on a Rocket)

At **GTC Washington, D.C.**, Nvidia unveiled **Kyber Galaxy**, a version of its top **Vera Rubin NVL72** rack built for **space**. It was codesigned with **SpaceX**.

![Kyber Galaxy vs a ground-based NVL72 rack](/posts/half-ton-supercomputer/kyber-galaxy-vs-ground.svg)

- 🧮 **Same brains:** **72 Rubin GPUs** + **36 Vera CPUs**, linked by NVLink.
- 🏋️ **Way lighter:** Nvidia says it fits in about **one-third** of the mass and volume. Reports put it at about **500 kg**.
- 🔌 **The trick:** they swapped heavy cable cartridges for a **single circuit-board midplane**. It's also built to survive radiation.
- ☀️ **Where:** inside SpaceX's solar-powered **Starmind** satellites in low Earth orbit.
- 📅 **When:** first flights planned for **2027**.
- 🧰 New software (**GeoNeMo**, **cuGeo**, **cuRF**) lets satellites process their own data in orbit instead of beaming it all down first.

```
ops:      "the data center is overheating"
nvidia:   "open a window"
ops:      "it's in SPACE"
nvidia:   "exactly. deploy the radiators." 🌌
```

**Reality check:** experts quoted by Reuters point to cost, radiation, space debris, heat, and latency. Full-scale orbital data centers are probably **years** away. And Elon says the big rollout depends on **Starship** being fully reusable.

> Your next GPU cluster might have a better view than you do.

---

## 💰 2. Jeff Dean's "Seed" Round: $1.2 Billion

Most startups raise a seed round to buy laptops. **Discovery Loop** raised **$1.2 billion**. 🤯

- 👥 **Founders:** **Jeff Dean**, **Sanjay Ghemawat**, **Oriol Vinyals**, and **Quoc Le**. If you've used Google search, MapReduce, or anything with "Transformer" in it, you've used their work.
- 🏦 **Led by:** **Radical Ventures** and **Khosla Ventures**. **Lightspeed**, **Kleiner Perkins**, and even **Alphabet** joined. **Geoffrey Hinton** and **Yann LeCun** are among 200+ angel investors.
- 🔬 **Mission:** use AI to **automate scientific research**. First up is machine learning research itself. Drug discovery and solar energy come later.
- 🏛️ It's a **public benefit corporation**.
- 📈 Dean says the team is at least **10x as productive per person** as elsewhere. That's his own claim, so take it with a pinch of salt. 🧂

```
normal seed round:   🌱
discovery loop:      🌳🌳🌳🌳🌳🌳🌳🌳🌳🌳🌳🌳
```

> When your résumé says "built Google," the word "seed" gets very flexible.

---

## 🌿 3. Aurora Gets Git Branches (for Your AI Agents)

At yesterday's **Data and AI keynote** at re:Invent, AWS's **Swami Sivasubramanian** announced **database branching** for **Amazon Aurora** (preview).

The problem: you want an AI agent to test changes on real data, but you **really** don't want it touching production. 😬

The fix: give each agent its **own branch** of the database.

![Aurora branching: one prod database, a branch per agent](/posts/half-ton-supercomputer/aurora-branching.svg)

- ⚡ A branch takes about **a minute** to make, using **copy-on-write**. It only stores what changes.
- ✍️ Each branch is **writable**. Up to **50 per cluster** by default.
- 🧰 Agents can create branches through the **AWS MCP server** and **Kiro**. It also hooks into **GitHub Actions** and **CodePipeline**.
- 🐘 Most reports say it starts with **Aurora PostgreSQL**.

```sql
-- agent, on its own branch:
DROP TABLE customers;   -- 💥
-- prod: "I felt nothing." 😌
```

> `git checkout -b` finally came for your database.

---

## 🐛 4. Project C2: AWS's Math-Powered Bug Hunter

AWS also showed **Project C2**, a bug-finder that mixes **AI agents** with **math proofs** (the same "automated reasoning" vibe as Greenlight from [yesterday's post](/posts/amazon-goes-open/)).

- 🧠 An agent writes down **what the code should do**, then checks the code against it. Tools like the **Lean** theorem prover help.
- 🧪 When it finds a bug, it writes a **test that proves it** and suggests a fix.
- 🐞 AWS ran it on **22 popular open-source databases and storage systems** and found nearly **800 reproducible bugs**. Some could cause **data loss**.
- 🔒 It starts with **concurrency bugs**, the "only breaks on Tuesdays under load" kind.
- 🚪 **Gated preview** for now.

**Fair caveat:** nobody has shown yet that it beats existing tools, or how much human review each finding needs.

> Race conditions: the bugs that only show up when you're not looking. C2 is always looking. 👀

---

## 🏛️ 5. Jensen's 12-Hour Day in Congress

Nvidia CEO **Jensen Huang** spent close to **12 hours** in a closed-door session with **House investigators** about Nvidia chips ending up in **China**.

- 🗣️ Lawmakers say Huang **agreed under oath** that some Nvidia chips **were diverted** to China. In 2025, he had said there was **"no evidence"** of that.
- 🤷 Reports say many of his answers were **"I do not recall"** or **"I don't know."** Committee chair **Brian Mast** called it **"willful blindness."**
- ⚖️ Nvidia says its export controls are strong. **No one has been charged.**
- 🔁 Another hearing is expected once the **new Congress** is sworn in.

The very next day, he was on stage at GTC talking about data centers in orbit. Busy week. 🧥

---

## ⚡ Lightning Round

- 🔐 **OpenAI** announced **GPT-6.2 Cyber**, its new security model. Early access is for **vetted organizations** only, through the API, **Codex**, and **Amazon Bedrock**. No start date or pricing yet.
- 🧠 **Micron's** CEO says memory will be **even harder to get in 2027 and 2028** than it is now. Planning a RAM upgrade? Maybe don't wait. 💸
- 🗂️ AWS says **AWS Context** is now **generally available**. It gives agents a map of your company's data.
- 🎰 re:Invent wraps up **tomorrow (Dec 4)**.

---

## 🧾 TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Kyber Galaxy | NVL72-class rack, ~⅓ the mass, flies on SpaceX sats in 2027 | 🛰️ cloud → space |
| Discovery Loop | Jeff Dean & co. raise a $1.2B seed to automate science | 🌳 "seed" |
| Aurora branching | One writable DB branch per AI agent (preview) | 🌿 git for data |
| Project C2 | AI + math proofs found ~800 bugs in 22 OSS projects | 🐛 bug bounty, automated |
| Huang hearing | ~12 hours, some chips were diverted to China | 🏛️ "I do not recall" |

Somewhere in low Earth orbit, a GPU is about to get the best cooling of its life. ❄️🛰️
