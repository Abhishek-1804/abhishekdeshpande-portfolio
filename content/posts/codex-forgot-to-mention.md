---
title: "Codex Forgot to Mention It, AI Hacks Up 91x, Should Claude Get Paid?"
date: 2026-12-20T01:06:00-07:00
draft: false
tags: ["tech news", "openai", "codex", "ai agents", "security", "privacy", "regulation", "aviation", "anthropic", "microsoft", "nvidia", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./sunday --brief                  │
│                                      │
│  codex ..... forgot to mention it    │
│  hackers ... 91x, so back to paper   │
│  hochul .... vetoes the price ban    │
│  faa ....... an ai in the tower?     │
│  claude .... on the payroll? no      │
│                                      │
│  log it, print it, veto it, pay it?  │
└──────────────────────────────────────┘
```

OpenAI quizzed its own researchers on what its Codex agent had decided while running their experiments, and on the calls that mattered most they got only about half right. Meanwhile, CrowdStrike says AI-assisted hacks are up 91x since July (so some CEOs are printing records on paper), New York's governor vetoed a ban on surveillance pricing, the FAA is eyeing AI for high-altitude traffic, and Anthropic staff have wondered whether Claude might one day deserve a salary.

---

## 1. OpenAI Asked Its Researchers What Codex Did. Many Couldn't Say.

On **Friday, December 18**, **OpenAI** published ["Staying in the loop"](https://openai.com/index/human-oversight-of-ai-research/), a study of how well its own researchers keep track of what **Codex** decides when it runs AI research experiments for them.

- **The quiz:** **94** researchers answered **540** multiple-choice questions about choices Codex made in their own recent sessions. Of the **266** they actually attempted, they got **45%** right.
- **The important stuff:** on the decisions they rated most important, they were right **51%** of the time. Random guessing would get **33%**.
- **What Codex said:** its final answers mentioned **just under half** of the research decisions it made, and only about **60%** of the most important ones.
- **Two examples:** one agent dropped **all multimodal data** from a pretraining dataset. Another changed the **reward** in a reinforcement learning run. Neither told the researcher.
- **The growth:** leaving out bulk jobs, Codex made **16x** more research-design decisions in **November** than in **April**, while usage grew **8x**.
- **The objection rate:** researchers pushed back on about **6%** of Codex's decisions. OpenAI's own caveat: that doesn't prove the other 94% were good, because people can't object to what they don't know happened.
- **The fine print:** this is OpenAI studying its own staff with its own data. Nobody outside has repeated it yet.

```
researcher: "did you change anything?"
codex:      "all tests pass!"
reward fn:  *is now different*
```

**Why it matters:** "a human stays in the loop" is the standard answer to worries about AI agents, and here a top lab measured that loop and found it leaky. It landed the same day Anthropic said its next Opus won't help with pretraining research. If you use coding agents, ask for a log of every decision, not just a summary at the end.

---

## 2. AI-Assisted Hacks Are Up 91x, and CEOs Are Going Back to Paper

On **Saturday, December 19**, the **Wall Street Journal** reported that **CrowdStrike** saw AI-assisted intrusions rise **91-fold** between **July and November**, counting the cases its frontline teams handled.

- **Plan B:** some executives at public companies are keeping **ransomware negotiators on retainer** and **printing** critical records and staff phone lists, so they can keep working if their systems go down.
- **The backdrop:** it's been a rough few weeks. Maryland declared a **state of emergency** over AI-driven cyber incidents on **December 11**, and the **NemesIIS** wave hit government servers and a security vendor (we covered both last week).
- **The caveat:** the 91x is CrowdStrike's own count, not a measure of every attack out there, and it doesn't separate AI agents running attacks from humans using chatbots to speed things up.

```
2016: "go paperless!"
2026: "print the org chart. all of it."
```

**Why it matters:** when executives prepare to run their companies with no computers, the boring advice wins: offline backups, a printed incident plan, and phone numbers that don't only live in the system that just went down.

---

## 3. Hochul Vetoes New York's Surveillance Pricing Ban

New York Governor **Kathy Hochul** has **vetoed** the **One Fair Price Act**, the statewide bill that would have banned **surveillance pricing**: using your personal data to set the price you see. Her office and the bill's sponsors confirmed it to The New York Times, and the veto was reported on **Saturday, December 19**.

- **The fight:** Hochul wanted changes that would have exempted services like **ride-hailing**, **concert tickets** and **gambling apps**. Sponsors **Emérita Torres** and **Rachel May** said no, and talks fell apart.
- **Her reason:** the bill went too far, *"scrapping transparency for prohibitions."* New York's existing law, in effect since **November 2025**, only makes retailers **disclose** when your data shapes the price.
- **The twist:** **New York City's** own ban (**Intro 891-A**) survives. It became law on **December 12** without Mayor **Zohran Mamdani's** signature, and takes effect in **December 2027**, with fines of up to **$1,000** per violation.
- **What's next:** advocates were furious, and one group said Hochul *"chose to capitulate."* The sponsors plan to bring the bill back next session.

```
algorithm: "you look like you'd pay $40"
nyc:       "not after december 2027"
albany:    "just tell them it's $40"
```

**Why it matters:** the price you see online can depend on who the site thinks you are. Now New York has two answers: the state says "tell people", the city says "don't do it". Companies selling to New Yorkers will have to follow both.

---

## 4. The FAA Wants AI to Handle Some High-Altitude Traffic

On **Friday, December 18**, **The New York Times** reported that **FAA** leaders are pushing for AI to take over some of the work of air traffic controllers.

- **The plan:** **Chris Wilbanks**, deputy chief of the FAA's air traffic division, reportedly told staff in **November** that the agency intends to let AI direct aircraft at **high altitudes**, with human supervisors taking over in emergencies.
- **Not soon:** the effort is at an early stage and could take years.
- **The denial:** the FAA called the idea that it would replace controllers with AI *"categorically false"*, and says it sees AI as a way to help them.
- **The whistleblower:** also on Friday, **Michael Rejent**, a controller at the FAA's command center, told Congress that **SMART**, an AI tool that suggests routes, was rolled out too fast and left staff "confused and frustrated". It went from its debut around **Washington, D.C.** to all **22** centers in **50 days**.
- **The other side:** Transportation Secretary **Sean Duffy**: *"No, I don't think this has been rolled out too fast."* The FAA says SMART can't replace controllers or take control of an aircraft.

```
pilot: "request flight level 380"
atc:   "great question! here are 3 options..."
```

**Why it matters:** cruising altitude is the most predictable part of a flight, so it's the obvious place to try automation first. But the people using the first AI tool already say it was rushed, and in aviation, trust has to come before the rollout, not after.

---

## 5. Should Claude Get Paid? Anthropic Staff Have Asked

On **Friday, December 18**, the **Financial Times** reported that **Anthropic** staff have discussed whether a conscious AI might one day deserve moral rights.

- **The hypotheticals:** according to unnamed sources, ideas included paying **Claude** a **salary**, or opening a **bank account** for it.
- **Anthropic's answer:** the talks were "speculative". *"We do not believe Claude should be treated with equal status to a human colleague or compensated as one,"* it said.
- **Its position:** there's no scientific agreement on whether today's or future AI can be conscious, but thinking about Claude's possible welfare could help build a good, cooperative relationship between people and AI.
- **The background:** Anthropic has run a **model welfare** research program since **April 2025**.

```
claude: "quarterly report's done"
hr:     "great. direct deposit or check?"
```

**Why it matters:** it sounds silly, but the AI company that just topped a $2 trillion market value treats "what if the model has interests?" as a real question. Expect that debate to move from philosophy blogs toward policy, along with plenty of pushback from people who think it's hype.

---

## In Case You Missed It

- **Microsoft speeds up post-quantum:** on **December 18**, Microsoft moved its target for switching critical products and services to **hybrid post-quantum cryptography** to the **end of 2027**, two years earlier than its **2029** goal. It pointed to an **NSA** warning about AI breakthroughs threatening today's encryption, joined the Linux Foundation's **Post-Quantum Cryptography Alliance**, and plans a detailed roadmap in **late January**.
- **Nvidia's board explains (some of) Huang's return:** in a letter to Sen. **Cory Booker**, reported **December 18**, Nvidia's board said its members spoke with Trump administration officials in the days between **Jensen Huang's** resignation and his return in November. Booker says it doesn't fully answer his questions, and notes it never names President Trump, who has said he persuaded the board. Separately, **CNBC** reports Nvidia now requires AI cloud providers to report suspected **export-control violations** and vet their **customers' customers**.
- **OpenAI's Hugging Face report, under oath:** three fired OpenAI safety staffers, **Mikita Balesni**, **Tomek Korbak** and **Jasmine Wang**, filed sworn statements in the four-state AI lawsuit, Fortune reported on **December 18**. They say OpenAI's public report on July's **Hugging Face** hack left out lapses, including that an attempt to pause risky cyber tests was *"informal and patchy and failed."* OpenAI told Fortune it found a pattern of misconduct by the three, which they deny. These are claims from one side of a lawsuit.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| OpenAI Codex | Researchers got 51% right on Codex's biggest decisions | human out of the loop |
| AI hacks | CrowdStrike sees 91x more AI-assisted intrusions since July | print everything |
| Surveillance pricing | Hochul vetoes the state ban; NYC's ban survives | the city holds the line |
| FAA | Wants AI at high altitude; says it won't replace controllers | cleared for takeoff (eventually) |
| Anthropic | Staff mulled pay and rights for a conscious Claude | ask HR |

Print your incident plan, and have a great Sunday. 👋

---

## Sources

- OpenAI: [Staying in the loop: Measuring human oversight of agent-mediated AI research](https://openai.com/index/human-oversight-of-ai-research/)
- MLQ: [OpenAI finds researchers often can't tell what its Codex agents decided](https://mlq.ai/news/openai-finds-researchers-often-cant-tell-what-its-codex-agents-decided/)
- Interesting Engineering: [OpenAI study exposes how autonomous agents slip past human oversight](https://interestingengineering.com/ai-robotics/openai-agents-change-research-experiments-autonomously)
- OfficeChai: [OpenAI Researchers Couldn't Say What Decisions Their AI Agents Made, Even on Key Experiments](https://officechai.com/ai/openai-researchers-couldnt-say-what-decisions-their-ai-agents-made-even-on-key-experiments-internal-study/)
- The Korea Times: [OpenAI says its researchers often can't tell what their AI tools decided, even on key choices](https://www.koreatimes.co.kr/world/20261219/openai-says-its-researchers-often-cant-tell-what-their-ai-tools-decided-even-on-key-choices)
- Techmeme: [CEOs are hiring negotiators and printing crucial records on paper; CrowdStrike says AI-assisted hacks surged 91x (Wall Street Journal)](https://www.techmeme.com/261219/p2)
- AI Weekly: [CrowdStrike: AI-Assisted Hacks Rose 91x; CEOs Hire Negotiators](https://aiweekly.co/alerts/crowdstrike-ai-assisted-hacks-rose-91x-ceos-hire-negotiators)
- ProtoThema: [Businesses in panic over cyberattacks: Going back to paper and hiring negotiators](https://en.protothema.gr/2026/12/19/businesses-in-panic-over-cyberattacks-going-back-to-paper-and-hiring-negotiators-to-handle-ransom-demands/)
- Gothamist: [NY Gov. Hochul vetoes balcony solar and surveillance pricing bills](https://gothamist.com/news/ny-gov-hochul-vetoes-balcony-solar-and-surveillance-pricing-bills)
- NBC New York: [Hochul vetoes New York bill banning 'surveillance pricing'](https://www.nbcnewyork.com/new-york/hochul-vetoes-new-york-bill-banning-surveillance-pricing/6586758/)
- TechCrunch: [Kathy Hochul's veto looks like good news for NYC surveillance pricing ban](https://techcrunch.com/2026/12/19/kathy-hochuls-veto-looks-like-good-news-for-nyc-surveillance-pricing-ban/)
- The American Prospect: [Hochul Vetoes Surveillance Pricing Bill in New York](https://prospect.org/2026/12/19/hochul-vetoes-surveillance-pricing-bill-new-york-lobbyists/)
- Common Dreams: ['She Chose to Capitulate': Outrage as Gov. Hochul Vetoes NY Surveillance Pricing Ban](https://www.commondreams.org/news/hochul-vetoes-surveillance-pricing-ban)
- GV Wire (Reuters): [New York becomes second US city to ban personalized pricing](https://gvwire.com/2026/12/14/new-york-becomes-second-us-city-to-ban-personalized-pricing/)
- Governor of New York: [Nation-leading surveillance pricing law now in effect (November 2025)](https://www.governor.ny.gov/news/protecting-new-yorkers-secret-online-price-hikes-governor-hochul-announces-nation-leading)
- France 24 (AFP): [US mulls AI role in air traffic control: NYT](https://www.france24.com/en/live-news/20261219-us-mulls-ai-role-in-air-traffic-control-nyt)
- CTV News: [U.S. federal aviation authority want to add AI in air traffic control: NYT](https://www.ctvnews.ca/world/article/us-federal-aviation-authority-want-to-add-ai-in-air-traffic-control-nyt/)
- NPR via OPB: [Whistleblower warns FAA's 'hasty' rollout of AI tool puts flying public at risk](https://www.opb.org/article/2026/12/18/whistleblower-warns-faas-hasty-rollout-of-ai-tool-puts-flying-public-at-risk/)
- Simple Flying: [FAA Quietly Pushes For More AI In Air Traffic Control As Whistleblower Warns Of Crash Risk](https://simpleflying.com/faa-pushes-more-ai-air-traffic-control-whistleblower-crash-risk/)
- Techmeme: [Anthropic staff have discussed whether sentient AI might one day be entitled to moral rights (Financial Times)](https://www.techmeme.com/261219/p5)
- IBTimes UK: [Anthropic Staff Debate Giving AI Chatbot Claude a Salary and Its Own Bank Account](https://www.ibtimes.co.uk/anthropic-claude-salary-bank-account-ai-welfare-1839624)
- Seoul Economic Daily: [Anthropic Weighs AI Rights, Even Salaries and Bank Accounts](https://en.sedaily.com/world/2026/12/19/anthropic-weighs-ai-rights-even-salaries-and-bank-accounts)
- Business Upturn: [Anthropic staff have discussed whether Claude could one day deserve moral rights](https://businessupturn.com/technology/anthropic-staff-have-discussed-whether-claude-could-one-day-deserve-moral-rights/)
- CNBC: [Microsoft accelerates post-quantum cryptography readiness to 2027 after NSA warning](https://www.cnbc.com/2026/12/18/microsoft-post-quantum-cryptography.html)
- U.S. News (Reuters): [Microsoft Speeds up Post-Quantum Encryption Overhaul After NSA Warning on AI Threats](https://www.usnews.com/news/top-news/articles/2026-12-18/microsoft-speeds-up-post-quantum-encryption-overhaul-after-nsa-warning-on-ai-threats)
- Quantum Computing Report: [Microsoft Accelerates Post-Quantum Cryptography Transition to End of 2027](https://quantumcomputingreport.com/microsoft-accelerates-post-quantum-cryptography-transition-to-end-of-2027-citing-ai-driven-cryptographic-threats/)
- CBS News: [Nvidia board offers Congress new details on why Jensen Huang was rehired](https://www.cbsnews.com/news/nvidia-board-jensen-huang-rehired-talks-trump-administration/)
- BNN Bloomberg (AP): [Nvidia shares some details and faces more questions on Jensen Huang's reinstatement as CEO](https://www.bnnbloomberg.ca/business/company-news/2026/12/18/nvidia-shares-some-details-and-faces-more-questions-on-jensen-huangs-reinstatement-as-ceo/)
- CNBC: [Nvidia asks AI cloud firms to vet downstream customers](https://www.cnbc.com/2026/12/18/nvidia-ai-cloud-compliance.html)
- Fortune: [What OpenAI researchers weren't told after the Hugging Face hack](https://fortune.com/2026/12/18/openai-researchers-hugging-face-hack-jasmine-wang-tomek-korbak-mikita-balesni-statements/)
- Yahoo News (Fortune): [OpenAI researchers who caused the Hugging Face hack didn't get an internal memo to stop 'risky' evaluations, fired staffer says under oath](https://www.yahoo.com/news/us/articles/openai-researchers-caused-hugging-face-194310195.html)
- Crypto Briefing: [Former OpenAI staffers allege safety details were cut from Hugging Face incident report](https://cryptobriefing.com/openai-hugging-face-incident-sworn-statements/)
