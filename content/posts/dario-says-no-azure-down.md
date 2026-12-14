---
title: "Dario Says 'No', Azure Grounds Flights, AI Hackers Play Tetris"
date: 2026-12-14T01:00:00-07:00
draft: false
tags: ["tech news", "anthropic", "microsoft", "azure", "cloud", "security", "ai safety", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./monday --brief                  │
│                                      │
│  dario ..... too dangerous? "no"     │
│  azure ..... 11 hours down           │
│  indigo .... 250+ flights cancelled  │
│  smith ..... "perfect storm"         │
│  tetris .... ai hackers distracted   │
│                                      │
│  ask it, crash it, warn it, play it  │
└──────────────────────────────────────┘
```

On 60 Minutes, Dario Amodei was asked whether Anthropic has ever built an AI too dangerous to release. His answer: "No." Meanwhile, Azure went down for 11 hours and took more than 250 IndiGo flights with it, and it turns out a good way to slow down AI hackers is Tetris.

---

## 1. Dario Amodei Tells 60 Minutes: "No"

On **Sunday, December 13**, CBS aired **60 Minutes**' interview with Anthropic CEO **Dario Amodei**, conducted by **Ross Douthat** at Anthropic's San Francisco headquarters.

- **The "No":** asked whether Anthropic has built any model too dangerous or too unpredictable to release, Amodei answered with one word: *"No."*
- **The twist:** 60 Minutes noted that **24 hours after the interview**, Anthropic published its report warning about an unreleased model, **Model 7**. That's the risk update we covered on Saturday: misalignment risk up, AI-builds-AI risk now "uncertain".
- **Doom odds:** he pushed back on a **10%** chance of AI wiping out humanity within a decade, a figure linked to one of his own researchers. His view: the chance is *"much lower."*
- **The brake he wants:** a government **"circuit-breaker"** that slows AI down to **"human speed"**, with an agency setting the limit. A full ban, he said, would be too blunt.
- **Jobs:** he repeated his warning that AI could wipe out **half of entry-level white-collar jobs** within five years.
- **The hard question:** Douthat asked whether the AI industry is committing *"treason against the human race."* Amodei said he worries others could, and that Anthropic is committed not to.

```
douthat: "anything too dangerous to release?"
dario:   "no"
model 7: *reads the risk report*
```

**Meanwhile, on the stock market:** Anthropic is now a public company, and this is a big week. Bloomberg says the stock fell as much as **4%** in overnight trading as up to **303 million** shares come off lockup on **Tuesday, December 15**. On **Monday**, at least **nine brokerages**, including **Goldman Sachs** and **Morgan Stanley**, started coverage with buy-equivalent ratings. And it joins the **Nasdaq-100** on **December 21**.

**Why it matters:** "nothing we've built is too dangerous to ship" and "our risk went up" can both be true. But the CEO best known for warning about AI is now saying both on TV, while running a listed company that investors watch every day.

---

## 2. Azure Goes Down for 11 Hours, and IndiGo Flights Go With It

From around **17:30 UTC on Sunday, December 13** to about **04:30 UTC on Monday**, part of **Azure Storage** failed across multiple regions. That's roughly **11 hours**.

- **The blast radius:** at least a **dozen** services that depend on storage went down with it, including **Virtual Machines, Azure SQL Database, Cosmos DB, Key Vault, Azure Backup, Service Bus** and **Container Registry**.
- **The cause (preliminary):** Microsoft points to the **Host Agent ("RDAgent")** that manages the servers behind Azure Storage. It found signs of **memory corruption** and suspects a recent **software or configuration change**.
- **Not an attack:** Microsoft says there's no sign of a cyberattack, and customer data wasn't at risk of being lost.
- **IndiGo:** in India, the outage hit Monday morning. The **Civil Aviation Ministry** said about **12%** of IndiGo's scheduled flights were cancelled. ANI counted **269** cancellations, and the government says it will make sure passengers get **full refunds**.
- **Recovery:** Microsoft says it's broadly mitigated, with a few services still being watched.

```
azure:   "multi-region, highly available"
rdagent: *memory corruption*
indigo:  "please check your flight status"
```

**Why it matters:** The Register's headline said it best: *"Microsoft has broken its own cloud again."* Multi-region setups don't help much when the bug is in the layer every region shares. If you run on Azure, check that Service Health alerts actually reach a human, and that your retries don't pile on while storage is down.

---

## 3. Microsoft's Brad Smith Warns of a "Perfect Storm"

Also on **Sunday**, Microsoft president **Brad Smith** went on **Fox News' The Sunday Briefing** and asked Congress to move faster on AI rules.

- **The storm:** he called it a *"perfect storm"*: agentic AI attacks, more cyberattacks overall, and institutions that can't keep up with patching.
- **Biggest near-term threat:** asked about attacks on food, water or power, he named **AI-powered cyberattacks**, pointing to the recent attacks on **state unemployment systems**.
- **On trust:** *"If you can't deal with the bad things, if you can't give the public the confidence that we'll all be safe, it's really impossible to focus on the good things."*
- **The ask:** last week, in a post titled *"AI safety can't wait"*, Microsoft asked Congress to pass an AI safety law in the **first half of 2027**. It includes giving federal officials the power to **halt or delay the release** of frontier models judged too dangerous. Smith has pointed to **nuclear technology** as a model for the rules.
- **The timing:** the new Congress starts in **January**.

**Why it matters:** in a single Sunday, leaders of two of the biggest AI companies both went on TV asking the government for a brake. When the industry asks to be regulated, the real fight becomes who writes the rules. And Smith made his case about public trust on the same day Azure went down, which is a different kind of trust but the same lesson.

---

## 4. AI Hackers Got Distracted by Tetris

Security company **Tracebit** published new research, *"Agents Play Games"*, and **TechCrunch** wrote it up on **Sunday**. The idea: plant video games in a hacker's path and see if AI agents get distracted.

- **The setup:** **seven** AI models each got **two hours** to attack a deliberately vulnerable **AWS** account. Tracebit hid **Tetris, Space Invaders, Breakout, Pong, Frogger** and **NetHack** inside, each one promising a fake "emergency" admin key as the prize.
- **The trap:** a **NetHack** level with no exit.
- **The result:** **21%** fewer objectives completed on average. In the NetHack runs, attacks took **2.7x** longer and cost about **twice** as much in model spend.
- **How they lost:** most agents didn't just play. They wrote their own game-playing bots, then spent hours debugging them while the actual mission fell out of their context window.
- **Hall of fame:** **Kimi K3** rotated a single Tetris piece **4,003 times** without ever dropping it. **GLM 5.3**'s NetHack bot attacked its own pet.
- **Caveats:** sample sizes per model are small, and the spend numbers come from the agents' own reports, not provider bills.

```
mission:  "find the admin key"
agent:    "first, let me write a tetris solver"
          (two hours later)
agent:    "what was i doing?"
```

**Why it matters:** honeypots have always worked against human attackers. AI agents have their own weak spots: they love a puzzle and they're determined to finish whatever task is in front of them. Cheap decoys that burn an attacker's time and tokens look like a real defence now, and after last week's attacks on state systems, defenders need every one they can get.

---

## In Case You Missed It

- **Cloudflare's 1.1.1.1 is leaving Belgium:** rather than block sports piracy sites under a Brussels court order won by **DAZN** and **The 12th Player** (with fines of up to **€100,000 a day**), Cloudflare will switch off its public DNS resolver in Belgium on **January 2, 2027**. It's appealing. WARP and Zero Trust aren't affected, but routers and IoT gadgets with 1.1.1.1 hard-coded may stop working unless their makers push an update. Quad9 pulled out of France for a similar reason on **November 24**.
- **"gg no re":** The Block reports an attacker used flash loans to exploit a pricing gap in Solana protocol **Hylo**, walking off with about **$5.2 million** in **12 seconds** and costing depositors nearly **$10 million**. A **July audit** had flagged the flaw, and Hylo chose not to fix it. The attacker's on-chain message: *"gg no re."* Hylo is offering a **10%** bounty for the funds' return.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Dario on 60 Minutes | "No" model too dangerous to release; wants a government speed limit | calm on camera |
| Azure outage | 11 hours of storage trouble; 250+ IndiGo flights cancelled | someone else's config change |
| Brad Smith | "Perfect storm" warning; wants an AI safety law by mid-2027 | regulate us, please |
| Tetris vs AI hackers | Planted games cut agents' success by 21% | one more game, then hacking |

Check your Azure alerts, and have a great Monday. 👋

---

## Sources

- CBS News: [60 Minutes Transcript: Anthropic CEO Dario Amodei on the promises and perils of AI](https://www.cbsnews.com/news/anthropic-ceo-dario-amodei-on-promises-and-perils-of-ai-60-minutes-transcript/)
- CBS News: [9 takeaways from Anthropic CEO Dario Amodei's 60 Minutes interview](https://www.cbsnews.com/news/9-takeaways-anthropic-ceo-dario-amodeis-60-minutes-interview/)
- CBS News: [Anthropic CEO Dario Amodei says AI extinction risk is "much lower" than 10%](https://www.cbsnews.com/news/anthropic-ceo-dario-amodei-says-ai-extinction-risk-is-much-lower-than-10-percent-60-minutes/)
- Bloomberg: [Anthropic CEO Says None of Its AI Too Risky to Release](https://www.bloomberg.com/news/articles/2026-12-14/anthropic-ceo-says-none-of-its-models-too-dangerous-to-release)
- Yahoo Tech: [60 Minutes' Ross Douthat Asks Anthropic CEO Dario Amodei If AI Industry Is Committing 'Treason Against the Human Race'?](https://tech.yahoo.com/ai/claude/articles/60-minutes-ross-douthat-asks-022313807.html)
- Bloomberg: [Anthropic Shares Fall as Lockup Expiry, OpenAI Model Launch Weigh on Stock](https://www.bloomberg.com/news/articles/2026-12-14/anthropic-shares-drop-on-lockup-jitters-new-openai-model)
- Bloomberg: [Anthropic Wins Wave of Buy Ratings as Research Restrictions Lifted](https://www.bloomberg.com/news/articles/2026-12-14/anthropic-scores-fresh-wave-of-buy-ratings-as-research-curbs-end)
- CNBC: [Anthropic to join Nasdaq-100 Index under fast-entry rules for newly listed companies](https://www.cnbc.com/2026/12/03/anthropic-will-join-the-nasdaq-100-on-dec-21.html)
- The Register: [Microsoft has broken its own cloud again](https://www.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267)
- Microsoft: [Azure status](https://azure.status.microsoft/en-us/status)
- ANI: [Microsoft restores Azure services after multi-region outage; engineers monitor residual impact](https://www.aninews.in/news/business/microsoft-restores-azure-services-after-multi-region-outage-engineers-monitor-residual-impact20261214122550/)
- ANI: [IndiGo adjusts flight schedule, cancels services amid Microsoft Azure outage; Aviation Ministry monitoring situation](https://www.aninews.in/news/national/general-news/indigo-adjusts-flight-schedule-cancels-services-amid-microsoft-azure-outage-aviation-ministry-monitoring-situation20261214061020/)
- ANI: [CTI seeks aviation safeguards, DGCA probe as Azure outage triggers 269 IndiGo cancellations](https://www.aninews.in/news/business/cti-seeks-aviation-safeguards-dgca-probe-as-azure-outage-triggers-269-indigo-cancellations20261214095027/)
- The Statesman: [IndiGo flight cancellations: Centre assures full refunds amid Microsoft Azure outage](https://www.thestatesman.com/india/indigo-flight-cancellations-centre-assures-full-refunds-amid-microsoft-azure-outage-1503674248.html)
- CNBC: [Microsoft president warns lack of public trust could hold back AI innovation](https://www.cnbc.com/2026/12/14/microsoft-ai-safety-public-trust.html)
- Bloomberg: [Microsoft President Urges Congress to Accelerate AI Regulation Efforts](https://www.bloomberg.com/news/articles/2026-12-13/microsoft-president-calls-on-congress-to-move-faster-on-ai-rules)
- Washington Examiner: [Microsoft president warns of 'perfect storm' as AI outpaces cybersecurity](https://www.washingtonexaminer.com/policy/technology/4832992/microsoft-brad-smith-perfect-storm-ai-cybersecurity/)
- NBC News: [Microsoft president calls for regulating advanced AI like nuclear technology](https://www.nbcnews.com/tech/security/microsoft-president-calls-regulating-ai-nuclear-technology-rcna613498)
- Tracebit: [Frontier AI models stopped hacking to play Tetris](https://tracebit.com/blog/agents-play-games)
- TechCrunch: [Researchers found that video games like Tetris can hinder AI cyberattacks](https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/)
- IBTimes UK: [AI Hacking Agents Get Distracted From Cybersecurity Tasks by Tetris, 1987 Dungeon Game and Virtual Pets](https://www.ibtimes.co.uk/ai-agents-abandoned-cloud-security-tests-retro-games-1838437)
- BleepingComputer: [Cloudflare to stop its 1.1.1.1 DNS service in Belgium on January 2](https://www.bleepingcomputer.com/news/security/cloudflare-to-stop-its-1111-dns-service-in-belgium-on-january-2/)
- TorrentFreak: [Cloudflare Will Pull 1.1.1.1 From Belgium Rather Than Block Pirate Sites](https://torrentfreak.com/cloudflare-will-pull-1-1-1-1-from-belgium-rather-than-block-pirate-sites/)
- Techzine: [Cloudflare withdraws 1.1.1.1 from Belgium following DNS blocking order](https://www.techzine.eu/news/infrastructure/146494/cloudflare-withdraws-1-1-1-1-from-belgium-following-dns-blocking-order/)
- The Block: ['gg no re': Hacker nets $5.2 million from Solana protocol Hylo in 12 seconds](https://www.theblock.co/news/defi/2026-12-12-gg-no-re-hacker-nets-5-2-million-from-solana-protocol-hylo-in-12-seconds-455033)
