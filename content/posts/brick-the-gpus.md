---
title: "Lutnick Wants to Brick GPUs, TikTok Fined $2B, States Sue AI Labs"
date: 2026-12-18T01:00:00-07:00
draft: false
tags: ["tech news", "nvidia", "export controls", "tiktok", "regulation", "ai safety", "google", "privacy", "security", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./friday --brief                  │
│                                      │
│  lutnick ... self-bricking gpus      │
│  nvidia .... +12% anyway             │
│  tiktok .... fined for the scroll    │
│  4 states .. sue nine ai labs        │
│  google .... $1B over kids + gemini  │
│  doj ....... hacked via nemesiis     │
│                                      │
│  brick it, fine it, sue it, patch it │
└──────────────────────────────────────┘
```

The US Commerce Secretary told senators he wants smuggled AI chips to switch themselves off in China, and Nvidia's stock jumped nearly 12% anyway. Meanwhile, the EU fined TikTok a record €1.91 billion for its "slot machine" design, four states sued nine AI labs to pause "high-risk" models, and Google will pay $1 billion over Gemini for kids.

---

## 1. Lutnick Wants Smuggled GPUs to Brick Themselves

On **Thursday, December 17**, Commerce Secretary **Howard Lutnick** testified before the **Senate Banking Committee** about how Nvidia's AI chips reached China through **Megaspeed**, the Singapore company at the centre of the smuggling scandal. It got heated.

- **The brick rule:** Lutnick said Commerce is drafting a rule that would make chipmakers add software to export-controlled chips that checks where they are and **shuts them off** if they turn up somewhere banned, like China. *"That's a rule we're working on. I think you'll see that over the next month."* It would cover chip companies in general, not just Nvidia. No text has been published.
- **The route:** he said it's "unlikely" the chips went **directly** from Nvidia to Megaspeed. More likely they went through server makers like **Dell** or **Supermicro**, then down a chain of resellers and data center firms. He said "some percentage" of the chips Megaspeed bought reached China, "not all of them", and rejected the idea that Dell or Supermicro were the smugglers.
- **The blame:** he said it wasn't his job to block Megaspeed and blamed a multi-agency process. NBC News reports he also pointed at Treasury Secretary **Scott Bessent** and Trade Representative **Jamieson Greer** for delaying export rules.
- **The Huangs:** asked whether **Jensen Huang** knew Megaspeed was smuggling chips, he said *"I don't think so."* He also said he expects **Alice Huang**, the former Megaspeed executive, to be **indicted "very soon"**. Reports differ on whether the Justice Department cleared him to say that, and she hasn't been charged.
- **The fallout:** Sen. **Andy Kim** called on Lutnick to resign. Chair **Tim Scott** and ranking member **Elizabeth Warren** asked Nvidia board chair **Harvey Jones** and other directors to testify in public. Scott: *"And if they won't do it voluntarily, we will compel them to come before the committee."*
- **Wall Street's take:** relief. Nvidia closed up about **11.75%** at **$137.77**, adding roughly **$350 billion** in value, and the Nasdaq Composite gained about **4%**. A Bloomberg report that **Anthropic** is in early talks to borrow about **$17 billion** to buy Nvidia chips helped too. Goldman Sachs, Apollo and Blackstone are reportedly arranging it, as the first deal under Nvidia's financing programme.

```
senators: "how did the chips get to china?"
lutnick:  "resellers"
lutnick:  "next month, they brick themselves"
gpus:     *nervous fan noise*
```

**Why it matters:** a remote off switch would move export controls from customs officers into firmware. Nvidia already offers software that checks where its chips are, but it doesn't disable them. TechCrunch points out the obvious catch: a false positive bricks a very expensive chip. And buyers everywhere else may not love hardware that can be switched off from Washington.

---

## 2. The EU Fines TikTok €1.91 Billion for Its "Slot Machine" Design

On **Thursday, December 17**, the **European Commission** fined **TikTok** **€1.91 billion** (about **$2 billion**) under the **Digital Services Act**. It's the biggest DSA fine yet. The first one, against **X** in December 2025, was **€120 million**.

- **What it found:** TikTok didn't properly assess or reduce the risks of design features like **infinite scroll** and **autoplay**, which push compulsive use, especially by **minors** and vulnerable adults. That breaks the DSA's risk rules (**Articles 34 and 35**). The Commission's preliminary findings came in **February**.
- **The quote:** *"The app functions like a slot machine, that even minors can access 24/7,"* said Commission executive vice-president **Henna Virkkunen**. She called the changes TikTok offered "very limited".
- **The orders:** disable key features such as **infinite scroll**, add effective **screen-time breaks**, and stop minors using the app **at night**.
- **The deadline:** TikTok must send an action plan by the **end of May 2027**, or face more periodic penalty payments.
- **TikTok's answer:** it says it strongly disagrees, points to its time limits, sleep mode and usage dashboards, and will **appeal** to the EU courts.

```
tiktok: "just one more video"
eu:     "just one more fine"
```

**Why it matters:** this fine is about how the app is built, not what's posted on it. Infinite scroll and autoplay are in nearly every feed app, so every product team shipping a "For You" page now has a regulator calling a UX pattern a legal risk.

---

## 3. Four States Sue Nine AI Labs to Pause "High-Risk" Models

On **Wednesday, December 16**, a bipartisan group of four attorneys general, from **Rhode Island, Kentucky, New Hampshire** and **New Mexico**, sued the biggest AI labs in **federal court in Rhode Island**.

- **Who's sued:** **Anthropic, Google, Meta, OpenAI** and **SpaceX** (which owns xAI and Grok), plus China's **Alibaba, DeepSeek, Moonshot AI** and **Z.ai**.
- **The claims:** frontier AI is an **"ultrahazardous"**, abnormally dangerous activity, plus **negligence**, **public nuisance** and violations of **COPPA**, the US children's privacy law.
- **The ask:** stop training and releasing "high-risk" models until independent checks show they're "reasonably safe", with court-approved monitors. They also want at least **10% of computing power** spent on safety research, **strict liability** for harms, and an end to agreements that stop employees reporting safety problems. They're **not** asking for money, and everyday commercial AI isn't the target.
- **The fast lane:** an expedited motion for a **preliminary injunction** targets only the five **US** companies.
- **The pitch:** *"AI companies should not be their own safety inspectors,"* the four AGs said. The complaint leans on the CEOs' own warnings about AI going wrong. Rhode Island AG **Peter Neronha**: *"The AI race poses immediate danger to our state and our society, and action cannot wait."*
- **The replies:** Anthropic says it disagrees with the claims but supports strong government oversight of AI. OpenAI said *"it's imperative that Congress pass frontier safety legislation"*, pointing to its pitch for a federal AI regulator. Google, Meta and SpaceX didn't immediately comment.

```
ai ceos:  "this could end the world"
4 states: "noted. see you in court"
```

**Why it matters:** for years, the labs' warnings about catastrophe were a talking point. Now they're evidence. A court ordering a pause would be unheard of, but even an outside safety monitor would be a first for frontier AI. Compare that to the voluntary White House accord that Amazon and Microsoft just joined (see below).

---

## 4. Google Will Pay $1 Billion Over Gemini for Kids

On **Tuesday, December 16**, the **FTC** announced that **Google** has agreed to pay **$1 billion** to settle children's privacy claims about **Gemini**. It's the biggest penalty ever under **COPPA**, well above the **$170 million** Google and YouTube paid in 2019.

- **The allegation:** starting **May 6, 2025**, Google turned Gemini **on by default** for supervised accounts of children **under 13** without parents' verifiable consent. It switched that default off in **October 2025**.
- **The data:** Google must delete personal information it collected from kids through Gemini, unless parents agree to keep it.
- **The off switch:** parents get a control to turn Gemini off, and **K-12 schools** and parents get a version of **Google Search without AI Overviews or AI Mode**. Google also can't make kids use the Gemini chatbot to get to Search.
- **The fine print:** it's a **proposed** order, so a judge still has to approve it. Google doesn't admit wrongdoing, and the AI-free search has no release date beyond "the coming months".

```
google: "gemini is on by default!"
ftc:    "for 8-year-olds?"
google: "...here's $1B and an off switch"
```

**Why it matters:** Google has spent two years putting AI into everything, on by default. Now a regulator has made it build an AI-free Search for schools and parents. If schools take it up, it'll show how many people actually want the AI turned off.

---

## 5. Hackers Got Into the Justice Department Through NemesIIS

This week, the **US Justice Department** confirmed that hackers breached one of its systems.

- **What was hit:** a **legacy** system for emergency communications that was already being retired. It's now offline. A source told Reuters it sends emergency alerts to Justice Department staff.
- **How:** **NemesIIS** (**CVE-2026-142748**), the ASP.NET flaw in Microsoft's IIS web server that was patched on **December 8** and has been exploited ever since.
- **Who spotted it:** **Gambit Security**, after the attackers left logs from **ARTEX**, an AI penetration-testing framework, on an exposed server.
- **What was taken:** Gambit believes the stolen data includes **phone numbers** and **text messages**, and a source told Forbes there's evidence of stolen data on federal law enforcement staff. The DOJ hasn't confirmed what was taken and says it's still investigating.

**Why it matters:** the systems being switched off are often the ones nobody patches. If you run IIS, patch, restart, then look for web shells, and don't skip the old servers.

---

## In Case You Missed It

- **Amazon and Microsoft sign the AI accord:** on **December 16**, President Trump said he'd agreed to let **Amazon** and **Microsoft** join the **White House Accord on Super Intelligence**. That makes **eight** signatories, after Anthropic, Google, Meta, Nvidia, OpenAI and SpaceX's AI unit signed in September. It's voluntary, with no penalties, though Trump calls it "morally binding".
- **$200 million of stolen Nvidia chips:** police near **Los Angeles** say they recovered an estimated **$200 million** in stolen Nvidia chips after a freeway chase of a stolen tractor-trailer on **December 9**, then found a second stolen trailer in **Palmdale**. Two men face grand theft charges. Police haven't said which chips they were or where they were going, and ABC News reports the **FBI** is looking into a possible national security angle.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Lutnick hearing | Wants GPUs that brick in China; Nvidia +12% anyway | have you tried turning it off? |
| TikTok | €1.91B DSA fine; told to switch off infinite scroll | the scroll stops here |
| States vs AI labs | Four AGs sue nine labs to pause "high-risk" models | see you in court |
| Google + FTC | $1B over Gemini for kids; AI-free Search for schools | off by default |
| DOJ breach | Legacy alert system hacked via NemesIIS | patch the old stuff too |

Check your kids' Google settings, and have a great Friday. 👋

---

## Sources

- CNBC: [Lutnick defends Commerce's pace on restricting chip sales to Megaspeed: Live updates](https://www.cnbc.com/2026/12/17/howard-lutnick-testimony-live-updates.html)
- CBS News: [Defiant Lutnick deflects blame for Nvidia chip scandal at fiery Senate hearing](https://www.cbsnews.com/live-updates/howard-lutnick-senate-hearing-nvidia-chips-jensen-huang/)
- TechCrunch: [Lutnick says he will require tech to 'brick' chips and GPUs smuggled into China](https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/)
- Tom's Hardware: [Lutnick says smuggled Nvidia chips went from Dell and Supermicro to China](https://www.tomshardware.com/tech-industry/policy/lutnick-says-smuggled-nvidia-chips-went-from-dell-and-supermicro-to-china-commerce-secretary-tells-senators-that-chips-likely-did-not-go-directly-from-nvidia-to-megaspeed)
- Engadget: [What we learned from Howard Lutnick's Senate testimony on NVIDIA](https://www.engadget.com/2349877/what-we-learned-from-howard-lutnicks-senate-testimony-on-nvidia/)
- Fortune: [Lutnick says Alice Huang will be indicted 'very soon' as Sen. Andy Kim calls on him to resign](https://fortune.com/2026/12/17/lutnick-bessent-greer-megaspeed-senate-banking-hearing-nvidia-china/)
- The New Republic: [Lutnick Grilled on Why He Thinks Alleged Chinese Spy Will Be Indicted](https://newrepublic.com/post/219173/howard-lutnick-grilled-how-knows-suspected-chinese-spy-indicted)
- NBC News: [Howard Lutnick's testimony leaves senators frustrated, but Wall Street relieved](https://www.nbcnews.com/business/economy/lutnick-senate-nvidia-bessent-greer-wall-street-rcna615190)
- PBS NewsHour: [Live Updates: Commerce Secretary Lutnick testifies in Senate hearing on AI chips and China](https://www.pbs.org/newshour/politics/live-updates-commerce-secretary-lutnick-testifies-in-senate-hearing-on-ai-chips-and-china)
- The Hill: [Lawmakers threaten subpoenas for Nvidia executives, Trump official in national security inquiry](https://thehill.com/policy/technology/6287582-senate-requests-nvidia-testimony/)
- Virginia Business: [US Senate panel threatens to compel Nvidia board to testify on China chip exports](https://virginiabusiness.com/us-senate-panel-to-compel-testimony-from-nvidia-board-on-china-chip-exports/)
- Yahoo Finance: [Stock market today: Nasdaq soars 4%, Dow and S&P 500 jump as Nvidia leads tech rally](https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html)
- Yahoo Finance: [Tech stocks gain $1.5 trillion in value after Lutnick says 'unlikely' Nvidia chips went directly to China](https://finance.yahoo.com/markets/stocks/articles/tech-stocks-gain-1-5-185011319.html)
- Investing.com (Reuters): [Anthropic in talks for $17 billion financing to buy Nvidia chips, source says](https://www.investing.com/news/stock-market-news/goldman-apollo-in-talks-for-anthropics-17-billion-chip-financing-bloomberg-news-reports-5090601)
- The Star: [Goldman, Apollo in talks for Anthropic's $17 billion chip financing, Bloomberg News reports](https://www.thestar.com.my/tech/tech-news/2026/12/17/goldman-apollo-in-talks-for-anthropic039s-17-billion-chip-financing-bloomberg-news-reports)
- European Commission: [Commission fines TikTok €1.91 billion for breaching the Digital Services Act](https://digital-strategy.ec.europa.eu/en/news/commission-fines-tiktok-eur191-billion-breaching-digital-services-act)
- Euronews: [EU fines TikTok €1.91 billion and orders overhaul of addictive features](https://www.euronews.com/2026/12/17/eu-fines-tiktok-191-billion-and-orders-overhaul-of-addictive-features)
- NPR: [TikTok fined $2 billion by EU over 'addictive' design](https://www.npr.org/2026/12/17/g-s1-160040/eu-fines-tiktok)
- TechCrunch: [TikTok fined $2B by EU over harmful impact of its 'addictive design'](https://techcrunch.com/2026/12/17/tiktok-fined-2b-by-eu-over-harmful-impact-of-its-addictive-design/)
- RTÉ: [TikTok fined €1.91bn by EU over harmful, addictive design](https://www.rte.ie/news/europe/2026/1217/1603233-tiktok-fine/)
- BleepingComputer: [TikTok fined $2 billion in Europe over addictive design](https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/)
- Computer Weekly: [European Commission: TikTok's addictive design breaches EU law](https://www.computerweekly.com/news/366639072/European-Commission-TikToks-addictive-design-breaches-EU-law)
- The Register: [EU metes out first-ever Digital Services Act fine, dings X for blue check deception](https://www.theregister.com/2025/12/05/eu_fines_x_dsa)
- Rhode Island Attorney General: [Attorney General Neronha, bipartisan coalition sue AI companies seeking independent safety oversight and halt to unsafe development](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)
- NPR: [States sue OpenAI, Meta, Anthropic and Chinese AI giants over 'catastrophic' risks](https://www.npr.org/2026/12/16/nx-s1-6080100/state-lawsuits-ai-safety-openai-anthropic)
- CNBC: [Anthropic, OpenAI, Meta, SpaceX, Alphabet sued by four states over safety concerns](https://www.cnbc.com/2026/12/16/four-states-sue-anthropic-openai-meta-spacex-over-safety-concerns.html)
- Axios: [States sue OpenAI, Anthropic, other labs to halt frontier AI development](https://www.axios.com/2026/12/16/state-lawsuit-openai-anthropic-ai)
- CBS News: [4 states sue Anthropic, OpenAI and others, seeking to halt "high-risk AI models" over safety](https://www.cbsnews.com/news/states-sue-ai-companies-high-risk-ai-openai-anthropic-google/)
- Boston Globe: [States sue AI companies over safety](https://www.bostonglobe.com/2026/12/16/metro/ai-companies-safety-lawsuit-openai-antropic-meta-google/)
- Fox Business: [Four states sue OpenAI, Google, Meta and SpaceX to cap AI computing power](https://www.foxbusiness.com/fox-news-tech/states-sue-openai-google-meta-spacex-cap-ai-computing-power)
- Tech Times: [State Attorneys General Sue Five US AI Labs; Emergency Motion Skips Four Chinese Developers](https://www.techtimes.com/articles/332684/20261217/state-attorneys-general-sue-five-us-ai-labs-emergency-motion-skips-four-chinese-developers.htm)
- CBS News: [Google agrees to record $1 billion FTC settlement and allows schools to opt out of AI search](https://www.cbsnews.com/news/google-ftc-settlement-1-billion-kids-privacy-schools-ai-search/)
- The Hill: [Google reaches $1 billion settlement with FTC, will let schools opt out of AI features](https://thehill.com/policy/technology/6285584-google-settled-ftc-ai-fine/)
- Fortune: [What is the Google FTC $1 billion settlement?](https://fortune.com/2026/12/16/what-is-the-google-ftc-1-billion-settlement-coppa-gemini-ai-mode-schools/)
- BleepingComputer: [FTC seeks $1 billion Google settlement over children's Gemini privacy](https://www.bleepingcomputer.com/news/security/ftc-seeks-1-billion-google-settlement-over-childrens-gemini-privacy/)
- MediaPost: [FTC Fines Google $1 Billion Over Gemini Chatbot For Children](https://www.mediapost.com/publications/article/420161/ftc-fines-google-1-billion-over-gemini-chatbot-fo.html)
- The Next Web: [Google to pay $1B and let schools turn off AI search in FTC deal](https://thenextweb.com/news/google-1b-ftc-coppa-settlement-schools-ai-search-gemini)
- BleepingComputer: [US Justice Department confirms cyberattack amid AI hacking wave](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)
- SecurityWeek: [US Justice Department Reportedly Hacked via NemesIIS Vulnerability](https://www.securityweek.com/us-justice-department-reportedly-hacked-via-nemesiis-vulnerability/)
- SC Media: [Justice Department confirms cyberattack amid NemesIIS exploit wave](https://www.scworld.com/news/justice-department-confirms-cyberattack-amid-nemesiis-exploit-wave)
- Security Affairs: [AI-powered attack reportedly breached US Justice Department exploiting NemesIIS flaw](https://securityaffairs.com/205755/hacking/ai-powered-attack-reportedly-breached-us-justice-department-exploiting-nemesiis-flaw.html)
- The Hill: [Trump adds Amazon and Microsoft to White House super intelligence accord](https://thehill.com/policy/technology/6287907-amazon-microsoft-sign-white-house-ai-accord/)
- Seattle Times: [Amazon, Microsoft join AI pact after Trump says he 'agreed' to let them](https://www.seattletimes.com/business/amazon-and-microsoft-join-ai-pact-after-trump-agreed-to-let-them-in/)
- Scripps News: [Police recover an estimated $200M in stolen Nvidia chips after pursuing a fleeing tractor-trailer](https://www.scrippsnews.com/us-news/crime/police-recover-an-estimated-200m-in-stolen-nvidia-chips-after-pursuing-a-fleeing-tractor-trailer)
- CTV News: [Police chase uncovers more than US$200M worth of stolen Nvidia chips](https://www.ctvnews.ca/world/article/police-chase-uncovers-more-than-us200m-worth-of-stolen-nvidia-chips/)
