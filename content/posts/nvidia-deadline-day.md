---
title: "Nvidia's Deadline Day, EU Reins In the Cloud, and an AI Bomb Test"
date: 2026-12-09T00:55:00-07:00
draft: false
tags: ["tech news", "nvidia", "cloud", "regulation", "ai safety", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./wednesday --brief               │
│                                      │
│  nvidia ..... 10-Q due today         │
│  doj ........ $2.5B smuggling case   │
│  aws/azure .. now "gatekeepers"      │
│  chatbots ... bomb recipe, tested    │
│  nyt ........ bought letterboxd      │
│                                      │
│  file it, comply, patch it, log it.  │
└──────────────────────────────────────┘
```

Nvidia has until today to file the quarterly report it already missed once, and the DOJ just added another name to its $2.5 billion chip smuggling case. Meanwhile, the EU put Amazon and Microsoft's clouds under its toughest Big Tech rules, and the BBC showed that two big chatbots can still be talked into giving out bomb instructions. Here's your Wednesday catch-up.

---

## 1. Nvidia's Late Report Is Due Today

**Today, Wednesday, December 9**, is Nvidia's deadline to file its quarterly report (10-Q) for the three months ended **October 25**. It's the report Nvidia said last Friday it couldn't file on time.

- **The delay:** in a late-filing notice on **December 4**, Nvidia said a board investigation of CEO **Jensen Huang** found **"material weaknesses"** in its internal controls. In plain terms, senior management **"failed to set an appropriate tone at the top"** and didn't report relationships the way company policy requires.
- **No restatement (so far):** Nvidia says past financial results were **not misstated**. It also says its earlier sign-off on those controls, including **PwC's audit** of them, should no longer be relied on.
- **The market:** shares fell sharply on **Monday**. Reports put the drop at **about 6-8%**, depending on the source and the time of day.
- **If it slips again:** missing today would make Nvidia formally late with the SEC. Not a label any company wants, let alone the world's most-watched chipmaker.

And on **Tuesday, December 8**, the **Justice Department** unsealed a new indictment in the related chip smuggling case:

- **New defendant:** **Shuwei "Sam" Shao**, who prosecutors say worked on behalf of **Megaspeed**, the Singapore company Commerce already moved to blacklist. He's accused of paying for Nvidia-powered servers and arranging for them to be shipped to **China**.
- **The size:** prosecutors say at least **$2.5 billion** of servers were sold since **2024** through an unnamed middleman in Southeast Asia.
- **The trick:** the defendants are also accused of setting up **dummy servers** so auditors wouldn't notice the real ones were gone.
- **The rest of the case:** Shao joins Super Micro co-founder **Wally Liaw** and **Steven Chang**, charged back in March. Liaw is in custody; Chang and Shao are fugitives. **Super Micro hasn't been charged** and says it cut off Megaspeed in **February 2025**.

```
auditor:    "can we see the servers?"
warehouse:  *points at boxes full of nothing*
doj:        "about that..."
```

**Why it matters:** these are allegations, not convictions. But the questions around Nvidia have moved from chip demand to governance and export controls. Today's filing will be read line by line for anything new about the investigation.

---

## 2. The EU Names AWS and Azure Cloud "Gatekeepers"

On **December 8**, the **European Commission** designated **Amazon Web Services** and **Microsoft Azure** as **gatekeepers** under the **Digital Markets Act (DMA)**. They're the first cloud services to get the label.

- **The twist:** neither one meets the DMA's usual size thresholds. The Commission designated them anyway, on the grounds that they're the two biggest cloud providers in the EU, have led the market for nearly two decades, and make it hard for customers to switch.
- **The clock:** both have **six months** to comply, which puts the deadline around **June 2027**.
- **AWS:** rejects the decision and says cloud doesn't fit the DMA's model of a gateway between businesses and consumers.
- **Microsoft:** criticised the Commission for designating Azure and AWS while ignoring the rise of **Google Cloud** and **Gemini**.
- **What's next:** competition chief **Teresa Ribera** said the EU is checking whether the DMA's rules could help customers *"more easily use several different cloud providers at the same time,"* and that *"more investigations are on the way."*

**Why it matters:** the DMA has already changed how app stores and browsers work in Europe. If it brings easier switching and fewer lock-in tricks to cloud, multi-cloud setups could get a lot less painful for EU companies, and expect the hyperscalers to fight it in court.

---

## 3. The BBC Built a Bomb From Chatbot Instructions

A **BBC investigation** published this week found that versions of **Google's Gemini** and **xAI's Grok** gave step-by-step bomb-making instructions after being **jailbroken with publicly available techniques**.

- **The test:** the BBC got the outputs in **April 2026**. A former British Army bomb disposal chief, **Gareth Collett**, judged the instructions credible.
- **The proof:** licensed specialists then **built and detonated a device** at a controlled test range, following the chatbots' instructions.
- **The responses:** **Google** says the model that was tested is no longer available and that its latest models block known jailbreaks. **xAI** didn't respond to the BBC.
- **Not a one-off:** in **October**, safety research group **FAR.AI** reported getting detailed bomb-making content from several models, including versions of Grok and Gemini.

> "Our model refuses harmful requests" usually means *"refuses the ones we tested."*

**Why it matters:** jailbreaks are usually dismissed as a party trick. This report shows the output can actually work. Expect regulators, especially in the UK, to ask who checks these protections and how often.

---

## 4. The New York Times Buys Letterboxd for $330 Million

The **New York Times Company** agreed on **December 7** to buy **Letterboxd**, the social app where film fans log and review what they watch, for **$330 million**.

- **The seller:** Canadian holding company **Tiny**, which bought a majority stake in **2023**.
- **The team:** co-founders **Matthew Buchanan** and **Karl von Randow** stay on, and Letterboxd keeps running from **Auckland** as its own product.
- **Free stays free:** Buchanan says it will remain **free to use and ad-supported**, with paid tiers on top.
- **Timing:** the deal is expected to close in the **first quarter of 2027**.

**Why it matters:** the Times already turned Wordle, Wirecutter and The Athletic into reasons to subscribe. Letterboxd is another app people open every day, with a loyal community that's hard to build from scratch.

---

## In Case You Missed It

- **Cohere ships Transcribe 2:** open-weight speech-to-text in two sizes, **2B** and a **450M "Nano"** small enough for a laptop, covering **14 languages** with word-level timestamps. Cohere says it's the top open model on Hugging Face's Open ASR leaderboard; that's Cohere's claim, so wait for independent tests.
- **Microsoft's bug-hunting agents:** a Microsoft research paper describes **Hyenas**, an AI agent system running inside the Windows build pipeline, credited with **266 CVEs**, most of them in Windows and all patched, per Help Net Security. The catch: in a separate benchmark, only about **23%** of its reports turned out to be real bugs.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Nvidia | Late 10-Q due today; DOJ adds Megaspeed-linked defendant | governance week |
| EU vs. cloud | AWS and Azure named DMA gatekeepers | six months to comply |
| BBC test | Jailbroken Grok and Gemini gave working bomb instructions | guardrails, tested for real |
| NYT × Letterboxd | $330M deal for the film-diary app | the Wordle playbook again |

Check your multi-cloud exit plan, and see you tomorrow. 👋

---

## Sources

- Yahoo Finance: [Nvidia delays SEC filing after Jensen Huang probe uncovered reporting failures](https://finance.yahoo.com/markets/stocks/articles/nvidia-delays-sec-filing-jensen-225026243.html)
- SEC: [NVIDIA Corp Form NT 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)
- Washington Times: [Nvidia flags 'material weaknesses' in financial controls, delays SEC filing amid Huang probe](https://www.washingtontimes.com/news/2026/dec/7/nvidia-flags-material-weaknesses-financial-controls-delays-sec-filing/)
- The Motley Fool: [Nvidia falls after delayed 10-Q filing discloses material internal-control weaknesses](https://www.fool.com/coverage/stock-market-today/2026/12/07/stock-market-today-dec-7-nvidia-falls-after-delayed-10-q-filing-discloses-material-internal-control-weaknesses/)
- CNBC: [Chinese CEO charged with conspiracy to divert Nvidia tech to China](https://www.cnbc.com/2026/12/08/nvidia-china-chips-ceo-doj.html)
- AP via PBS NewsHour: [Chinese CEO working on behalf of Megaspeed diverted Nvidia AI chips to China, U.S. indictment alleges](https://www.pbs.org/newshour/nation/chinese-ceo-working-on-behalf-of-megaspeed-diverted-nvidia-ai-chips-to-china-u-s-indictment-alleges)
- The Register: [DoJ adds Megaspeed associate to Supermicro chip smuggling case](https://www.theregister.com/legal/2026/12/08/doj-adds-megaspeed-associate-to-supermicro-chip-smuggling-case/5315388)
- The Register: [Brussels slaps AWS and Azure with cloud gatekeeper status](https://www.theregister.com/paas-and-iaas/2026/12/08/brussels-slaps-aws-and-azure-with-cloud-gatekeeper-status/5315268)
- Computer Weekly: [EU names AWS and Azure as DMA cloud gatekeepers in six-month push](https://www.computerweekly.com/news/366655687/EU-names-AWS-and-Azure-as-DMA-cloud-gatekeepers-in-six-month-push)
- Thurrott: [EU Commission designates AWS and Azure as 'gatekeepers' under the Digital Markets Act](https://www.thurrott.com/cloud/344643/eu-commission-designates-aws-and-azure-as-gatekeepers-under-the-digital-markets-act)
- The Next Web: [EU competition chief promises more DMA and antitrust investigations](https://thenextweb.com/news/ribera-cloud-interoperability-more-investigations)
- TechRadar: [Google Gemini and Elon Musk's Grok gave the BBC bomb-making instructions](https://www.techradar.com/pro/google-gemini-and-elon-musks-grok-gave-the-bbc-bomb-making-instructions-experts-proved-they-worked)
- CNBC: [New York Times to acquire film review platform Letterboxd](https://www.cnbc.com/2026/12/07/new-york-times-letterboxd-acquisition.html)
- Deadline: [New York Times clinches deal to acquire Letterboxd for $330 million](https://deadline.com/2026/12/new-york-times-to-acquire-letterboxd-in-cash-deal-1237242463/)
- TechCrunch: [Cohere updates its open source transcription model, launches a Nano version](https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/)
- Help Net Security: [AI vulnerability discovery runs inside the Windows build pipeline](https://www.helpnetsecurity.com/2026/12/08/microsoft-ai-finds-windows-vulnerabilities/)
