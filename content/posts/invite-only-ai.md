---
title: "OpenAI's Invite-Only AI, a 331-0 Chip Vote, Anthropic's Rough Debut"
date: 2026-12-22T01:00:00-07:00
draft: false
tags: ["tech news", "openai", "anthropic", "nvidia", "export controls", "amazon", "ai agents", "amd", "local ai", "security", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./tuesday --brief                 │
│                                      │
│  openai .... new model, invite only  │
│  house ..... chip curbs, 331-0       │
│  anthropic . rough nasdaq-100 debut  │
│  amazon .... lets one ai agent in    │
│  amd ....... 763b on one desk        │
│                                      │
│  gate it, pass it, dump it, run it   │
└──────────────────────────────────────┘
```

OpenAI's newest frontier model is invite-only: GPT-Ada goes to a hand-picked list of companies like AMD and Shopify, and you can't get it in ChatGPT. Meanwhile, the House passed new AI chip curbs 331-0, Anthropic slid on its first day in the Nasdaq-100 as "#DeClaude" calls spread, Amazon let in its first outside AI shopping agent, and AMD ran a 763-billion-parameter model on one desktop chip.

---

## 1. OpenAI's Newest Model Is Invite-Only

On **Monday, December 21**, **OpenAI** launched **Voyager**, a program that gives a small group of vetted companies and research groups early access to models it hasn't released. The first one is **GPT-Ada**.

- **Who gets it:** early partners named in coverage include **AMD, Shopify, Epic Games** and **Mazda**. Not the public, and not ChatGPT subscribers.
- **How:** partners use it through **Codex**, the **OpenAI API** and partner cloud platforms, with access granted per use case. In some cases OpenAI's own researchers run the experiments for them, on even newer models still in development.
- **The pitch:** OpenAI says GPT-Ada shows promise in **chip design**, kernel optimization, software engineering, game development and research. Its showcase: one engineer used GPT-Ada agents (about **70** at a time) to build a **JavaScript engine in safe Rust in two days**, which OpenAI open-sourced under Apache 2.0.
- **The price:** not published. President **Greg Brockman** told **Bloomberg** that OpenAI will charge for Voyager models, and that pricing may depend on how a partner uses them and could include a **share of revenue**.
- **Why it's gated:** under OpenAI's own Preparedness Framework, GPT-Ada is rated **Critical** for cybersecurity, the top tier. According to reports on its system card, it got code running inside Chrome's renderer on **95%** of first attempts in an internal test, up from **90%** for GPT-6.3 Astra.
- **The bigger shift:** **Axios** reports that OpenAI and **Anthropic** have both floated selling access to unreleased frontier models, with some talks reaching **nine figures**. Some potential customers told Axios they fear it's the end of broad, open launches. OpenAI says its "commitment to broadly accessible AI hasn't changed".

```
openai, last week: agents skip chip work for a wedding
openai, this week: "our new model is great at chip design"
you:               "can i try it?"
openai:            "are you on the list?"
```

**Why it matters:** for years, the best model was one anyone could sign up for. Now the very top is turning into a private club, priced per deal and maybe paid in revenue share. If your company competes with a Voyager partner, they may soon have a better AI than you can buy.

---

## 2. The House Passes Chip Export Curbs, 331-0

Yesterday we said the House would vote on the Senate's chip export package. On **Monday, December 21**, it did: **331-0**, with no one voting against. It now goes to **President Trump**.

- **How:** the House used a fast-track procedure ("suspension of the rules") that needs a **two-thirds** majority. ABC counts **101** members who didn't vote.
- **What's in it:** three bills, bundled after the annual defense bill stalled:
  - **AI OVERWATCH Act:** restricts exports of advanced AI chips to **China** and other countries of concern, and gives Congress more say over chip export decisions.
  - **Chip Security Act:** exported AI chips need **location-tracking** technology, to stop them being diverted to blacklisted countries.
  - **MATCH Act:** gives allies **150 days** to line up their controls on **chipmaking equipment** with US rules.
- **Oversight:** the administration would have to tell Congress whenever certain chips are approved for sale to China.
- **Two tiers:** per ABC, chips would be "restricted" (including Nvidia's advanced **Blackwell** chips) or "covered" (including the older **H200**).
- **The open question:** the White House hasn't said whether Trump will sign it.
- **Beijing's response:** China's commerce ministry has warned that if the US "insists on going down this path", it will take countermeasures.

```
senate: passed, 0 objections
house:  passed, 331-0
trump:  *reviewing PR*
```

**Why it matters:** it's rare for anything to pass the House with zero "no" votes, especially a bill with Nvidia in the middle of it. If Trump signs it, chips that report where they are become law, and Nvidia's China sales get even harder.

---

## 3. Anthropic's Rough First Day in the Nasdaq-100

**Anthropic** (ticker **ANT**) joined the **Nasdaq-100** before Monday's open, replacing **CoreWeave**, just over a month after its IPO. Then the stock fell.

- **The drop:** shares fell as much as **11%** on Monday, to about **$137.7**, from Friday's record close of **$155.07**. They pared some losses later and were still down about **7%** in the afternoon.
- **The streak:** it ended a **six-day** winning run. Bloomberg said the stock was on track for its worst day since the IPO.
- **The reason:** mostly a classic "sell the news". Index funds had to buy their shares by Friday's close, and that expected buying helped fuel the run-up. Once they'd bought, traders took profits.
- **The backdrop:** a weekend boycott. Anthropic said on Friday that its next Opus model won't help with **LLM pretraining research** (we covered it on Saturday). Critics are angriest that Anthropic's **own research models are exempt**. Turing Award winner **Yann LeCun** replied *"Time to declaude"*, and **#DeClaude** took off, with developers posting cancelled subscriptions and some even adding "no Claude" clauses to their code licences.

```
friday:  index funds buy, $2T, champagne
weekend: #DeClaude
monday:  "who's selling?"  "everyone who bought friday"
```

**Why it matters:** index inclusion pushes a stock up before the day, not after, and Anthropic is a textbook case. The #DeClaude crowd is loud, but nobody outside Anthropic knows yet whether the cancellations add up to real money. The next earnings report will tell.

---

## 4. Amazon Lets Its First Outside AI Shopping Agent In

Also on **Monday**, **Amazon** announced a deal with **Instinct**, a personal AI assistant you talk to by text. It's the first outside AI shopping agent Amazon has let into its store.

- **How it works:** Instinct asks Amazon's own shopping assistant, **Alexa for Shopping**, for product picks, and the two agents talk over Amazon's **Shopping MCP**.
- **Who holds the checkout:** Amazon. Instinct doesn't place orders or handle payments. When you want to buy, it hands you a link into the Amazon app or website.
- **No login sharing:** you don't link your Amazon account or give Instinct access to it.
- **The ads:** some of Instinct's recommendations may be **Amazon Sponsored** listings.
- **Who's Instinct:** a San Francisco startup founded in **2025** by **Noah Shinn**, a former research scientist at **Sierra**. It's reportedly valued at **$10 billion**.
- **The U-turn:** Amazon has blocked other AI agents, including OpenAI's **ChatGPT** and Meta's **Muse**, from crawling its site. The deal is US-only, and Amazon hasn't said whether others will get the same access.

```
chatgpt:  "can i see your catalog?"   amazon: "no"
muse:     "can i see your catalog?"   amazon: "no"
instinct: "can i see your catalog?"   amazon: "sure, checkout's over here"
```

**Why it matters:** this is how Amazon wants agent shopping to work: your agent can browse, but Amazon keeps the checkout, the customer and the ads. If you're building a shopping agent, an MCP integration on the store's terms is the new deal on offer.

---

## 5. AMD Runs a 763B Model on One Desktop Chip

On **December 21**, **AMD** showed **DeepSeek V4.1 Flash**, a **763-billion-parameter** model, running locally on a single **Ryzen AI Max+ PRO 495** with **192GB** of unified memory.

- **The speed:** up to **32 tokens per second**, AMD says.
- **The trick:** a **2-bit** version of the model from **Unsloth**, shrinking the download from **508.4GB** to **300.5GB**. About **165GB** of weights sit in memory; the rest, a **135.2GB** lookup table called **Engram**, stays on the **NVMe SSD**. Each token only reads a few rows of that table, so slower storage is fine.
- **The fine print:** the 32 tokens/s needs a small **drafter** model helping; without it, **19.7**. It's an average of three runs on one short SQL prompt, on Linux, and AMD calls the results preliminary. No numbers yet for LM Studio, Unsloth Desktop or Lemonade.
- **The flex:** AMD says Ryzen AI Max PRO 400 systems are the only x86 platforms that can run the model locally.

```
2024: "you need a datacenter for that"
2026: "you need a desk. and a big ssd."
```

**Why it matters:** a frontier-sized open model running on one desktop means sensitive code and data never have to leave the building. The caveats are real (2-bit, a drafter, one prompt), but the gap between "local" and "frontier" keeps shrinking.

---

## In Case You Missed It

- **Update your iPhone:** on **December 21**, Apple released **iOS 27.3.1** and **iPadOS 27.3.1** to fix **CVE-2026-145459**, a flaw in **MobileBackup** where a booby-trapped SQLite database could run code during a backup. Apple says it's aware of a report that the bug may have been exploited in an "extremely sophisticated attack against specific targeted individuals" on versions before iOS 27.3. It was reported by **Maddie Stone** of OpenAI and **Bill Marczak** of Citizen Lab, a team best known for tracking spyware.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| OpenAI Voyager | GPT-Ada goes to invited partners only, priced per deal | velvet rope |
| Chip curbs | House passes export package 331-0; on to Trump | needs 1 approval to merge |
| Anthropic | Falls as much as 11% on Nasdaq-100 day one as #DeClaude trends | sell the news |
| Amazon x Instinct | First outside AI shopping agent let in; Amazon keeps checkout | you can look |
| AMD | 763B DeepSeek model runs on one 192GB Ryzen chip | datacenter on a desk |

Update your iPhone, and have a great Tuesday. 👋

---

## Sources

- VentureBeat: [OpenAI unveils powerful new model GPT-Ada for math, chip and game design, but only available to selected enterprises in new Voyager program](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program)
- The Next Web: [OpenAI opens its unreleased GPT-Ada model to select partners via Voyager](https://thenextweb.com/news/openai-voyager-gpt-ada-unreleased-model-partners-axios)
- Tom's Hardware: [OpenAI Voyager debuts for AI-assisted chip design and the 'next generation of game development'](https://www.tomshardware.com/tech-industry/artificial-intelligence/openai-voyager-debuts-for-ai-assisted-chip-design-and-the-next-generation-of-game-development-amd-and-epic-games-among-first-customers-using-new-gpt-ada-model)
- Quartz: [OpenAI launches Voyager to give select partners access to its newest AI model](https://qz.com/openai-voyager-gpt-ada-select-partners-access-122126)
- heise: [OpenAI wants to profit from exclusive access to top AI](https://www.heise.de/en/news/OpenAI-wants-to-profit-from-exclusive-access-to-top-AI-11568681.html)
- Engadget: [OpenAI just announced a program that will give select companies access to its most advanced models](https://www.engadget.com/2352693/open-ai-voyager-will-give-select-companies-access-to-its-most-advanced-models/)
- OfficeChai: [OpenAI, Anthropic Are Pitching Nine-Figure Deals For Access To Unreleased Frontier Models](https://officechai.com/ai/openai-anthropic-are-pitching-nine-figure-deals-for-access-to-unreleased-frontier-models-some-businesses-call-it-coercive/)
- MLQ: [OpenAI's GPT-Ada system card: 95% Chrome exploit rate, more test awareness](https://mlq.ai/news/openais-gpt-ada-system-card-95-chrome-exploit-rate-more-test-awareness/)
- CNBC: [House passes AI export control bills, sending them to Trump amid Nvidia scandal fallout](https://www.cnbc.com/2026/12/21/house-ai-chip-export-control-nvidia.html)
- NBC News: [House passes AI chip export restrictions, sending bill to Trump's desk](https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847)
- ABC News: [House unanimously passes chip export control package after Nvidia chip-smuggling hearings](https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252)
- CP24 (Reuters): [U.S. Senate, House approve chips export-control legislation, send bill to Trump](https://www.cp24.com/news/world/2026/12/21/us-senate-house-approve-chips-export-control-legislation-send-bill-to-trump/)
- Asharq Al-Awsat: [China Threatens 'Countermeasures' Over New US Chip Restrictions](https://english.aawsat.com/business/5355484-china-threatens-%E2%80%98countermeasures%E2%80%99-over-new-us-chip-restrictions)
- BNN Bloomberg: [Anthropic slumps on first day in Nasdaq 100 as index-driven support put to test](https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/12/21/anthropic-slumps-on-first-day-in-nasdaq-100-as-index-driven-support-put-to-test/)
- Investing.com: [Anthropic shares sink on Nasdaq 100 debut as 'DeClaude' calls spread](https://www.investing.com/news/stock-market-news/anthropic-shares-sink-on-first-day-in-nasdaq-100-5098606)
- CNBC: [Stocks making the biggest moves Monday: Anthropic, CoreWeave & more](https://www.cnbc.com/2026/12/21/stocks-with-big-moves-premarket-monday-coreweave-anthropic-nike-more.html)
- 24/7 Wall St.: [Anthropic Slides 7% on Its First Day in the Nasdaq 100, Snapping a Six-Day Winning Streak](https://247wallst.com/investing/2026/12/21/anthropic-slides-7-on-its-first-day-in-the-nasdaq-100-snapping-a-six-day-winning-streak-as-index-driven-support-is-put-to-the-test/)
- Cybernews: [Anthropic Claude research limits spark cancellation backlash](https://cybernews.com/ai-news/cancel-claude-subscription/)
- Implicator: [Why Developers Say It's Time to Declaude Anthropic's Claude](https://www.implicator.ai/developers-declaude-anthropic-ai-research-block/)
- Amazon: [Amazon and Instinct partner to make AI shopping easier](https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping)
- GeekWire: [Amazon strikes AI shopping deal with Instinct, keeps the checkout](https://www.geekwire.com/2026/amazon-strikes-ai-shopping-deal-with-instinct-keeps-the-checkout/)
- Yahoo Finance: [Amazon Ends Ban On Outside AI Agents With Partnership With Startup Instinct](https://finance.yahoo.com/technology/ai/articles/amazon-ends-ban-outside-ai-192222230.html)
- MediaPost: [Amazon Inks Its First AI Shopping Deal With Outside Agent](https://www.mediapost.com/publications/article/420235/amazon-inks-first-ai-shopping-deal-with-outside-ag.html)
- AMD: [Run DeepSeek V4.1 Flash on AMD Ryzen AI Max PRO 400 Series Agentic PCs](https://www.amd.com/en/blogs/2026/run-deepseek-v4-1-flash-ryzen-ai-max-pro-400-agentic-pcs.html)
- Tom's Hardware: [AMD runs DeepSeek's massive 763-billion-parameter AI model on a single 192GB Ryzen chip](https://www.tomshardware.com/tech-industry/artificial-intelligence/amd-runs-deepseeks-massive-763-billion-parameter-flash-ai-model-on-a-single-192gb-ryzen-chip-by-keeping-a-135gb-lookup-table-on-the-ssd-hits-up-to-32-tokens-per-second-with-a-drafter)
- Dataconomy: [AMD Runs DeepSeek's 763B AI Model On A Single Ryzen Chip](https://dataconomy.com/2026/12/21/amd-runs-deepseeks-763b-ai-model-on-a-single-ryzen-chip/)
- Guru3D: [AMD Runs DeepSeek V4.1 Flash on Ryzen AI Max PRO 495 With 192GB Memory](https://www.guru3d.com/story/amd-runs-deepseek-v41-flash-on-ryzen-ai-max-pro-495-with-192gb-memory/)
- SecurityOnline: [Apple iOS Zero-Day CVE-2026-145459 Exploited in the Wild](https://securityonline.info/apple-ios-zero-day-cve-2026-145459-exploited/)
- MLQ: [Apple releases iOS 27.3.1 to patch actively exploited MobileBackup zero-day reported by OpenAI and Citizen Lab](https://mlq.ai/news/apple-releases-ios-2731-to-patch-actively-exploited-mobilebackup-zero-day-reported-by-openai-and-citizen-lab/)
