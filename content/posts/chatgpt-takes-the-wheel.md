---
title: "ChatGPT Takes the Wheel, Gemini Pings First, Meta Goes Dark"
date: 2026-12-15T01:00:00-07:00
draft: false
tags: ["tech news", "openai", "google", "meta", "microsoft", "hashicorp", "security", "ai agents", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./tuesday --brief                 │
│                                      │
│  chatgpt ... drives your mac         │
│  gemini .... messages you first      │
│  meta ...... apps go dark            │
│  m365 ...... trips, day two          │
│  terraform . back after 133 hours    │
│                                      │
│  drive it, ping it, drop it, fix it  │
└──────────────────────────────────────┘
```

ChatGPT can now drive your Mac while you just talk to it, and Google's Gemini will message you before you message it. Meanwhile, Instagram, WhatsApp and Facebook went dark on Sunday night, Microsoft 365 tripped a day after Azure, and HCP Terraform is finally back after five and a half days.

---

## 1. ChatGPT Takes the Wheel With Skydive

On **Monday, December 14**, OpenAI launched **Skydive**, a new mode in the **ChatGPT desktop app for macOS** that lets you control your computer by talking to it (typing works too).

- **What it does:** Skydive watches your screen, then clicks, types and moves between apps in near real time. You can interrupt it mid-task and change direction.
- **How it's different:** older computer-use agents take a screenshot, think, click, and repeat. Skydive gets a **continuous live video feed** of your desktop, and your voice goes straight to the model as audio.
- **The speed claims (OpenAI's own):** responses are **17x faster** than ChatGPT's existing computer use in the default mode, and **26x faster** in the fastest mode. On the **OSWorld 2.1** benchmark, tasks take about **2 minutes** instead of **11**, with similar accuracy.
- **Who gets it:** **Pro** subscribers outside the **EEA, UK and Switzerland**, plus **Business Premium** customers everywhere. Windows is coming soon. Bloomberg reports **Plus** users get it later this month, though OpenAI's own post doesn't say so.
- **The cost:** it uses your existing **ChatGPT and Codex** usage limits.
- **Privacy:** OpenAI says it doesn't save images or video of your screen, or audio from your microphone, while Skydive is running.

```
you:     "book the 9am, reply to Sam, close Slack"
skydive: *already done*
you:     "wait, which Sam?"
```

**Why it matters:** Bloomberg's headline says Skydive controls a computer "at human speed". On Sunday, Dario Amodei told 60 Minutes he wants a government brake that slows AI down to "human speed". Same phrase, very different plans. Agents that can act as fast as you can are the point now, so think about what's open on your screen before you hand over the mouse.

---

## 2. Google's Gemini Agent Messages You First

Also on **Monday**, Google rolled out a new **Agent** tab in the **Gemini app**: one ongoing chat for questions, tasks and updates. It's free.

- **It talks first:** each morning it posts a briefing of your priorities, calendar clashes and important email. During the day it flags urgent things, like a double-booking. Google says it stays quiet unless something is worth a nudge.
- **It does chores:** it can draft replies in **Gmail**, rearrange your **Calendar**, compare prices on the web and **call businesses** for quotes or appointments.
- **It asks first:** it wants a voice or one-tap OK before sending messages or buying anything.
- **Where:** the Agent tab starts in the **US, Canada, Australia and South Korea**.
- **Gemini Live upgrade:** Live now runs on a new **Gemini 4 Live** model, which SiliconANGLE says responds more than **3x faster**. Give it a job by voice, hang up or lock your phone, and it keeps working across Gmail, Calendar, Drive, Docs, Sheets and the web, then notifies you when it's done. It's rolling out free on **Android and iOS** in **70+ languages**.
- **Next up:** **Google Messages** access, so the agent can read your texts, catch you up on chats, and draft and send replies.

**Why it matters:** OpenAI and Google both shipped agents on the same Monday, and they're built differently. Skydive drives your whole computer when you ask. Gemini lives in your Google account and comes to you first. Either way, the chatbot that waits for your question is going out of style.

---

## 3. Meta Goes Dark, Then Microsoft 365 Trips (Again)

Two big outages, back to back.

**Meta, Sunday night:** at around **11 p.m. ET on Sunday, December 13** (Monday morning in Europe and India), **Instagram, Facebook and WhatsApp** started failing for tens of thousands of users.

- **What broke:** on WhatsApp, many people could still send text, but photos, videos and voice notes failed. Meta's AI agent **Muse**, the **WhatsApp Cloud API** and **Ads Manager** were hit too.
- **The cause:** Meta blamed a technical issue in an internal system and said it was **not a cyberattack**. Services had recovered by Monday.

**Microsoft, Monday:** less than a day after the **11-hour Azure Storage outage** we covered yesterday, Microsoft had a second one.

- **What broke:** **Teams, SharePoint, OneDrive** and the **Microsoft 365 admin center** in **West Europe**, plus Office for the web, Defender for Office 365 and Microsoft Graph, per TechCrunch.
- **The cause (preliminary):** Microsoft first pointed to its **Azure Front Door** routing layer, then to *"an Azure DNS networking issue in West Europe"*. It's tracked as incident **MO1591835**.
- **Fixed:** Microsoft marked it resolved late on Monday afternoon, UK time. Its full post-incident review is still to come.

```
sunday:  azure storage    ✗
sunday:  instagram        ✗
monday:  teams            ✗
tuesday: you, in a meeting about all of the above
```

**Why it matters:** the internet runs on a handful of companies, and when one of their shared internal systems breaks, everyone feels it at once. If a WhatsApp or Teams outage would stop your business, now is a good week to write down your backup plan.

---

## 4. HCP Terraform Is Back After 133 Hours

HashiCorp's hosted **HCP Terraform** (formerly **Terraform Cloud**) came back late on **Monday, December 14**, US time, after being offline since **December 9**.

- **What happened:** on **December 9 at 16:13 UTC**, HashiCorp found **unauthorized access** inside HCP Terraform and shut the service down. Its bulletin is **HCSEC-2026-64**.
- **How long:** about **133 hours**, or five and a half days, with no remote runs for the teams that rely on it.
- **Who was hit:** HashiCorp says a **small subset** of customers was affected and has contacted them directly. Self-managed **Terraform** and **Vault** were not affected.
- **The cleanup:** HashiCorp says it rotated its cloud access, service-to-service and source control credentials and internal cryptography keys, and rebuilt its hosting and deployment infrastructure.
- **Your to-do:** **auto-apply is now off** on every workspace. You have to log in and turn it back on yourself.
- **Still unanswered:** at last report, HashiCorp hadn't said publicly how the attacker got in or what data, if any, was taken. The same bulletin covers an earlier incident in its **CI systems** from **December 7**, and HashiCorp hasn't said whether the two are linked.

```bash
# before re-enabling auto-apply:
# 1. check whether HashiCorp emailed you
# 2. rotate the cloud keys stored in your workspaces
# 3. then: terraform plan, and read it
```

**Why it matters:** HCP Terraform holds the keys to your whole cloud: provider credentials, variables and state files that often contain secrets. The Cloud Security Alliance says customers who were notified should treat every credential stored in, or reachable from, their HCP Terraform organization as compromised and rotate it now. Everyone else should probably rotate anyway, since it's cheap insurance.

---

## In Case You Missed It

- **TensorFlow is winding down:** Google released **TensorFlow 2.22** on **December 9** and, according to press coverage, it's the last release with new features. From here on it gets critical bug fixes, security patches and support for new Python versions. Google points TensorFlow Lite users to **LiteRT**, and coverage says it steers new generative AI work to **Keras 3** and **JAX**. 2.22 itself adds **Python 3.14** support. More than a decade after launch, the framework that helped kick off the deep learning boom is going quiet.
- **Anthropic's lockup ends today:** Bloomberg says the lockup on as many as **303 million** Anthropic shares ends on **Tuesday, December 15**, so early holders can start selling. The stock slipped ahead of it, and it joins the **Nasdaq-100** on **December 21**.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| OpenAI Skydive | ChatGPT drives your Mac by voice, up to 26x faster | hands off the mouse |
| Gemini agent | Gemini briefs you, nudges you and calls businesses | it texts first now |
| Meta + Microsoft 365 | Instagram, WhatsApp, Facebook down; Teams down a day after Azure | have you tried turning it on again |
| HCP Terraform | Back after 133 hours; auto-apply off, rotate your keys | plan before you apply |

Rotate your Terraform secrets, and have a great Tuesday. 👋

---

## Sources

- TechCrunch: [OpenAI's Skydive offers high-speed voice-controlled computer use](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/)
- Bloomberg: [OpenAI's Skydive Will Let Users Control Computers by Voice At Human Speed](https://www.bloomberg.com/news/articles/2026-12-14/openai-s-skydive-will-let-users-control-computers-by-voice-at-human-speed)
- OpenAI Developer Community: [Meet Skydive: Use your computer at the speed of thought](https://community.openai.com/t/meet-skydive-use-your-computer-at-the-speed-of-thought/1431315)
- VentureBeat: [OpenAI unveils Skydive, a persistent audio-visual agent that controls your entire computer by voice in near realtime](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime)
- Fast Company: [OpenAI's Skydive AI model can see your screen, listen to your commands, and operate desktop software in real time](https://www.fastcompany.com/91658001/openai-skydive-ai-model-release)
- The Next Web: [OpenAI's Skydive lets ChatGPT run your Mac by voice at human speed](https://thenextweb.com/news/openai-skydive-chatgpt-mac-computer-use-voice)
- Google: [Google introduces the new proactive Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- Google: [Gemini Live becomes a proactive personal agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/)
- 9to5Google: ['Gemini agent' in the Gemini app is a new continuous chat that proactively messages you](https://9to5google.com/2026/12/14/gemini-app-agent/)
- 9to5Google: [Gemini agent will soon get Google Messages access as Gemini Live goes agentic](https://9to5google.com/2026/12/14/gemini-live-agentic-google-messages/)
- SiliconANGLE: [Google releases new Gemini agent, major Gemini Live upgrade](https://siliconangle.com/2026/12/14/google-releases-new-gemini-agent-major-gemini-live-upgrade/)
- NBC News: [Instagram, Facebook, WhatsApp recover after outage hits thousands of users](https://www.nbcnews.com/tech/tech-news/meta-outages-instagram-whatsapp-facebook-down-rcna614459)
- Yahoo Tech: [Meta says Instagram, Facebook and Whatsapp outage resolved after going down for hours](https://tech.yahoo.com/social-media/breaking-news/article/instagram-facebook-and-whatsapp-down-for-users-meta-says-people-are-having-trouble-accessing-services-072319546.html)
- The Next Web: [Instagram, WhatsApp, and Facebook disrupted by a global Meta outage](https://thenextweb.com/news/meta-outage-down-worldwide)
- Fox Business: [Meta's Instagram, Facebook and WhatsApp platforms suffer widespread outage](https://www.foxbusiness.com/technology/metas-instagram-facebook-whatsapp-hit-global-service-outage)
- TechCrunch: [Microsoft is investigating a new outage affecting Microsoft 365 services, including Teams](https://techcrunch.com/2026/12/14/microsoft-is-investigating-a-new-outage-affecting-microsoft-365-services-including-teams/)
- The Week: [Second Microsoft outage in 24 hours: After Azure, 365 services disrupted](https://www.theweek.in/news/sci-tech/2026/12/14/microsoft-365-outage-second-disruption.html)
- UC Today: [Microsoft 365 Services Hit by Network Outage in West Europe](https://uctoday.com/in-brief/microsoft-365-services-hit-by-network-outage-in-west-europe)
- HashiCorp: [Update on the HCP Terraform environment](https://status.hashicorp.com/incidents/01M9W3KK98B4ENHPNQQ8FFCM7A)
- HashiCorp: [Unauthorized access within the HCP Terraform environment](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W)
- BleepingComputer: [HashiCorp confirms Terraform cloud breach, suspends services](https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/)
- The Hacker News: [HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html)
- Infosecurity Magazine: [HashiCorp Halts HCP Terraform Over Unauthorized Access](https://www.infosecurity-magazine.com/news/hashicorp-hcp-terraform-suspended/)
- Cloud Security Alliance: [HCP Terraform Breach: When the IaC Control Plane Holds Your Cloud Keys](https://labs.cloudsecurityalliance.org/research/csa-research-note-hcp-terraform-breach-state-credentials-202/)
- Google Developers Blog: [What's new in TensorFlow 2.22](https://developers.googleblog.com/whats-new-in-tensorflow-222/)
- Help Net Security: [TensorFlow 2.22: What's new and what breaks](https://www.helpnetsecurity.com/2026/12/10/tensorflow-2-22-released/)
- Bloomberg: [Anthropic Shares Fall as Lockup Expiry, OpenAI Model Launch Weigh on Stock](https://www.bloomberg.com/news/articles/2026-12-14/anthropic-shares-drop-on-lockup-jitters-new-openai-model)
