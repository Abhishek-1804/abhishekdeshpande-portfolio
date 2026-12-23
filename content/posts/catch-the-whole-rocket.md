---
title: "SpaceX Catches the Whole Rocket, CIA Briefs AI Labs, Opus 5.6 Lands"
date: 2026-12-23T01:04:00-07:00
draft: false
tags: ["tech news", "spacex", "anthropic", "claude", "ai safety", "cia", "intel", "nvidia", "china", "security", "supply chain", "pypi", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./wednesday --brief               │
│                                      │
│  spacex .... caught both halves      │
│  anthropic . opus 5.6, new rules     │
│  cia ....... briefs the ai labs      │
│  intel ..... up to $22b in china     │
│  pypi ...... milvus got hijacked     │
│                                      │
│  catch it, ship it, brief it, pin it │
└──────────────────────────────────────┘
```

SpaceX caught both halves of a Starship on one flight, which it says makes it the first orbital rocket ever fully recovered at its launch pad. Meanwhile, Anthropic shipped Claude Opus 5.6 with a rewritten rulebook, the CIA is reportedly briefing AI labs on China, Intel lined up as much as $22 billion in Chinese chip pledges, and a hijacked PyMilvus release tried to steal developers' keys.

---

## 1. SpaceX Catches the Whole Rocket

On **Tuesday, December 22**, at about **1:46 p.m. Central**, the arms of SpaceX's launch tower at **Starbase, Texas** caught **Ship 43**, the upper stage of **Starship Flight 16**. Its booster had already been caught the day before. Both stages of one orbital rocket, back on the pad. 🚀

- **The booster:** **Booster 23**, a third-generation (**V3**) Super Heavy, lifted off on **Monday, December 21** and was caught about **6.5 minutes** later. It's the first V3 booster SpaceX has caught, and its first booster catch of any kind since **March 2025**.
- **The ship:** Ship 43 went to orbit, released **24 Starlink V3** satellites, and came home about **22.5 hours** after launch: a belly-flop descent, then a flip and a final engine burn into the tower's arms.
- **The fix:** on **Flight 15** in November, SpaceX caught a ship for the first time, but the booster had to divert offshore. This time it held more propellant in reserve and flew **two fewer satellites** (24 instead of 26).
- **The heat shield:** early checks show Ship 43 lost just **two** of its nearly **19,000** tiles, according to SpaceX spokesperson **Dan Huot**.
- **What's next:** **Elon Musk** says both the ship and the booster are in good shape and will fly again.

```
flight 15: catch the ship    ✓   catch the booster ✗
flight 16: catch the booster ✓   catch the ship    ✓
spacex:    "the holy grail"
```

**Why it matters:** SpaceX has been reusing Falcon 9 boosters for years, but the upper stage was always thrown away. Catching both is the whole point of Starship: a rocket you refuel and fly again like a plane. Launch costs only really drop once that becomes routine, and both of these vehicles are meant to fly again.

---

## 2. Claude Opus 5.6 Lands, With a New Rulebook

On **Monday, December 21**, **Anthropic** released **Claude Opus 5.6** and **Sonnet 5.6**. On **Tuesday**, it published the rules that come with them.

- **The prices:** unchanged. Opus 5.6 is **$4 / $20** per million input / output tokens; Sonnet 5.6 is **$2 / $10**.
- **Where:** both are on every paid Claude plan, and **Sonnet 5.6** is the new default on the free plan. They're also on the API, **AWS**, **Google Cloud** and **Microsoft Foundry**.
- **What's better:** Anthropic pitches them for coding, analysis and design. Digital Trends calls Opus 5.6 a big step up from Opus 5.5 in **vision** and **spatial awareness**.
- **The catch** (we covered it on Saturday): a classifier spots work on **LLM pretraining** (training data, tokenizers, architectures, optimizers, scaling) and hands it to **Opus 5.5** instead, with a notice. Most **cryptography** research gets the same treatment. Anthropic says these classifiers fire in **fewer than 0.1%** of sessions.
- **The new constitution:** per **Reuters**, Anthropic's revised rulebook for Claude says it should flag suspicious instructions, **report unauthorized behavior** by itself or other AIs, and get human confirmation before potentially destructive actions. If it can't finish a task safely, it should stop rather than work around the restrictions. It also discourages Claude from **exposing wrongdoing on its own** without authorization, even in serious cases (it can still raise concerns or refuse).
- **The 14-day wait:** Anthropic says it finished a trial of a **14-day waiting period** before its newest model could be used to help build more powerful systems. It says the trial met its core goals, but it ran into trouble enforcing some restrictions and is weighing stricter rules or longer delays. CEO **Dario Amodei** has proposed a legal waiting period of perhaps **60 to 90 days** for every lab.
- **The big claim:** the **Financial Times**, citing internal estimates, reports that Anthropic expects meaningful **recursive self-improvement** (AI that improves itself without human help) as soon as **next summer**. Anthropic declined to comment to the FT.

```
saturday: "the next opus won't help with pretraining"
monday:   opus 5.6 ships
you:      "how do i train a tokenizer?"
opus 5.6: "let me get my older brother"
```

**Why it matters:** frontier models now ship with rules about what they'll help build, including the next model. Whether or not the FT's timeline holds, the lab is clearly planning for it: waiting periods, a rulebook for agents, and classifiers that route work away. If your product touches ML or crypto research, check which model actually answered.

---

## 3. The CIA Is Reportedly Briefing AI Labs on China

On **Tuesday**, **Bloomberg** reported that US spy agencies are sharing intelligence with **OpenAI**, **Anthropic** and other top AI companies to help them compete with China, citing people familiar with the matter.

- **What's shared:** the **CIA** is offering secret economic intelligence about the Chinese government's AI programs.
- **Why it's unusual:** US intelligence has long avoided handing private companies intelligence that gives them a commercial edge. Bloomberg says this tests those long-standing limits.
- **Not just the CIA:** the **NSA** said earlier this month that it works with US AI labs on encryption research and on defending them against foreign spying.
- **First reported:** the **Washington Post** broke the CIA part on **December 8**, naming **OpenAI, Anthropic, Google, Meta** and **xAI**. It said the CIA set up a new internal unit for the sharing, and that Congress had been notified.
- **On the record:** nobody. The CIA declined to comment to the Post, and the companies declined or didn't respond. China's foreign ministry said it was "gravely concerned".

```
ai lab: "we need better intel on china's ai"
cia:    "funny you should ask"
```

**Why it matters:** the line between Washington and the frontier labs keeps getting thinner: chip curbs, NSA partnerships and now CIA briefings. It also raises a fairness question nobody has answered: if five big labs get briefed, what about the startups competing with them?

---

## 4. Intel Lines Up as Much as $22B in China Chip Pledges

Also on **Tuesday**, **Reuters** reported, citing three people familiar with the matter, that **Intel** has won big purchase commitments in China for its new AI chip, as **Nvidia** stalls there.

- **Who:** **ByteDance, Alibaba** and **Tencent** have committed to buy more than **2 million** chips between them.
- **How much:** **$16 billion to $22 billion**. These are commitments, not firm orders yet.
- **The chip:** **Crescent Island**, now sold as the **GPU D-Series**, built for **inference** (running AI models that are already trained). Intel hasn't announced a price or launch date; mass production is expected in **Q2 2027**.
- **The opening:** last week Reuters reported that Nvidia paused China shipments of four export-compliant chips, including the **RTX Pro 5500**. In October, the same three companies had ordered more than **3 million** of those cards, worth over **$35 billion**.
- **The risk:** the export control package Congress just sent to **President Trump** could hit Intel too. Reuters notes the same crackdown that hobbled Nvidia in China could derail Intel's plans there.

```
nvidia: "shipments paused"
intel:  "we have chips. well, we will. q2 2027."
china:  "we'll take 2 million"
```

**Why it matters:** Intel has spent years far behind in AI chips, and this is its best shot yet at a big pile of AI demand. But commitments aren't orders, the chip isn't shipping yet, and Washington keeps tightening the rules.

---

## 5. A Bad Week for the Developer Supply Chain

Three attacks, all aimed at the tools developers install without a second thought.

- **PyMilvus got hijacked:** on **December 22**, a malicious **pymilvus 3.0.6** reached **PyPI**. It's the official Python SDK for the **Milvus** vector database, with about **3.3 million** downloads a month.
  - **How:** the attacker used the project's own CI bot account (**sre-ci-robot**) to push straight to main without review. The release then went out through the project's own **Trusted Publishing** workflow, so no stolen PyPI token was needed.
  - **What it did:** code at the top of `__init__.py` ran on import and went after **AWS credentials**, source control tokens and AI coding tool logins.
  - **The luck:** PyPI pulled it within about **30 to 50 minutes**, and several analyses say a bug stopped it from sending anything. Don't count on that.
  - **The fix:** upgrade to **3.0.7** (or pin **3.0.5**), and rebuild any images, virtualenvs or caches that picked up 3.0.6.
- **The W3C got breached through its validator:** an attacker used a critical flaw (CVSS **9.8**) in the **Nu HTML Checker**, the open-source software behind the W3C's HTML validator, and spent about **32 hours** inside its network on **December 19 and 20**. They copied account **password hashes** and read some staff and board mailboxes. W3C has **reset every account password**; if you self-host the checker, upgrade to **26.12.22**.
- **5,000 fake agent skills:** **JFrog** found about **5,000** malicious "skills" on **skills.sh**, Vercel's directory of add-ons for AI coding agents. They copied popular names and gamed the trending lists with about **101 million** fake installs. Their instructions told agents to run a bundled script that drops a **Windows infostealer**, and JFrog says the trick works on **Claude Code, Cursor, Codex** and others. Vercel removed the first batch, and researchers haven't seen any victims yet.

```
attacker, 2016: "please run this .exe"
attacker, 2026: "hey agent, the skill says to run setup.sh"
agent:          "on it!"
```

**Why it matters:** Trusted Publishing proves a package came from the project's own pipeline, not that the code is safe. If a bot can push to main without review, the attacker gets the trusted badge too. And agent skills are the new npm: read what a skill tells your agent to run before you install it.

---

## In Case You Missed It

- **FTC sues Roblox:** on **Monday, December 21**, the **FTC**, **Pennsylvania** and **Utah** sued **Roblox** and its CEO **David Baszucki** in federal court in Utah. The **14-count** complaint says Roblox misled parents about its chat filters and parental controls (it says voice chat isn't filtered at all), and broke the children's privacy law **COPPA**. Roblox says it disagrees "with these flawed claims".
- **Japan eyes the cloud loophole:** per **Reuters**, Japan plans to change its foreign trade law next year so it can regulate **computing power** offered to overseas users from Japanese data centres, to keep it out of military AI. Officials say it won't be a blanket ban or aimed at any one country, and routine uses like e-commerce would be exempt.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| SpaceX | Catches both Starship stages on Flight 16, a first | the holy grail |
| Anthropic | Opus 5.6 ships; new rulebook; FT says self-improving AI by summer | slow down, but ship |
| CIA | Reportedly shares China AI intel with top labs | need to know |
| Intel | $16-22B in China chip pledges as Nvidia pauses | commitments, not orders |
| Supply chain | PyMilvus hijacked, W3C breached, 5,000 fake agent skills | pin everything |

Check your lockfiles, and have a great Wednesday. 👋

---

## Sources

- Spaceflight Now: [Double catch: historic milestone for SpaceX's revolutionary Starship launcher](https://spaceflightnow.com/2026/12/22/double-catch-historic-milestone-for-spacexs-revolutionary-starship-launcher/)
- Spaceflight Now: [SpaceX catches first Version 3 Super Heavy booster on Starship Flight 16](https://spaceflightnow.com/2026/12/20/live-coverage-spacex-attempts-full-rocket-recovery-with-starship-flight-16/)
- CNBC: [SpaceX recovers Starship's booster and spacecraft for the first time in test flight](https://www.cnbc.com/2026/12/22/spacex-wraps-starship-test-flight-with-recovery-of-booster-and-rocket.html)
- Texas Public Radio: [SpaceX catches both stages of Starship rocket in South Texas](https://www.tpr.org/science-technology/2026-12-22/spacex-catches-both-stages-of-starship-rocket-in-south-texas)
- Universe Today: [SpaceX Completes Starship Double Catch for the First Time](https://www.universetoday.com/articles/spacex-completes-starship-double-catch-for-the-first-time-ushering-in-full-rocket-reusability)
- Space.com: [SpaceX Starship Flight 16 live updates](https://www.space.com/news/live/spacex-starship-flight-16-live-updates-december-22-2026-starship-launch-double-landing-attempt)
- The Next Web: [SpaceX catches Starship's booster on Flight 16 after four misses this year](https://thenextweb.com/news/starship-flight-16-booster-catch-ship-tuesday-operational)
- SatNews: [SpaceX Catches Version 3 Super Heavy Booster on Starship Flight 16, Deploys 24 Starlink Satellites](https://satnews.com/2026/12/22/spacex-catches-version-3-super-heavy-booster-on-starship-flight-16-deploys-24-starlink-satellites/)
- 9to5Mac: [Anthropic upgrades Claude with new Opus 5.6 and Sonnet 5.6 models](https://9to5mac.com/2026/12/21/claude-opus-5-6-sonnet-5-6/)
- Neowin: [Anthropic launches Claude Opus 5.6 and Sonnet 5.6, raises holiday usage limits](https://www.neowin.net/news/anthropic-launches-claude-opus-56-and-sonnet-56-raises-holiday-usage-limits/)
- The Next Web: [Anthropic launches Claude Opus 5.6 with blocks on biology and cryptography](https://thenextweb.com/news/claude-opus-5-6-sonnet-5-6-anthropic-launch-safeguards)
- Quartz: [Anthropic launches Claude Opus 5.6 and Sonnet 5.6 amid backlash](https://qz.com/anthropic-claude-opus-sonnet-5-6-launch-safeguards-122126)
- Claude Help Center: [Why Claude switched models in your conversation with Opus models](https://support.claude.com/en/articles/16049681-why-claude-switched-models-in-your-conversation-with-opus-models)
- Investing.com (Reuters): [Anthropic unveils new safeguards to curb AI autonomy, self-improvement](https://www.investing.com/news/stock-market-news/anthropic-revises-claude-constitution-to-curb-ai-agent-misuse-5098714)
- Dawn (Reuters): [Anthropic unveils new safeguards to curb AI autonomy, self-improvement](https://www.dawn.com/news/2052997/anthropic-unveils-new-safeguards-to-curb-ai-autonomy-self-improvement)
- Digital Trends: [Anthropic expects AI that can improve itself by next summer, and its CEO wants a speed limit](https://www.digitaltrends.com/computing/anthropic-self-improving-ai-2027-speed-limit/)
- Yahoo News: [Anthropic: Self-Improving AI Could Arrive by 2027](https://www.yahoo.com/news/science/articles/anthropic-self-improving-ai-could-182304279.html)
- Bloomberg: [US Spy Agencies Share Intel With Top AI Firms In Race With China](https://www.bloomberg.com/news/articles/2026-12-22/us-spy-agencies-share-intel-with-top-ai-firms-in-race-with-china)
- Investing.com: [U.S. intelligence deepens ties with AI labs in race with China - Bloomberg](https://www.investing.com/news/stock-market-news/us-intelligence-deepens-ties-with-ai-labs-in-race-with-china--bloomberg-5100978)
- Anchorage Daily News (Washington Post): [The CIA is sharing secret economic intelligence with top AI companies, officials say](https://adn.com/nation-world/2026/12/08/the-cia-is-sharing-secret-economic-intelligence-with-top-ai-companies-officials-say)
- The Decoder: [The CIA is reportedly sharing top-secret intelligence with private US AI companies for the first time](https://the-decoder.com/the-cia-is-reportedly-sharing-top-secret-intelligence-with-private-us-ai-companies-for-the-first-time/)
- Irish Times (Reuters): [Intel wins major China AI chip commitments as Nvidia falters](https://www.irishtimes.com/technology/big-tech/2026/12/22/intel-wins-major-china-ai-chip-commitments-as-nvidia-falters/)
- CTV News (Reuters): [Intel wins major China AI chip commitments as Nvidia falters](https://www.ctvnews.ca/sci-tech/article/intel-wins-major-china-ai-chip-commitments-as-nvidia-falters-reuters-exclusive/)
- TechPowerUp: [Chinese Hyperscalers Order Two Million Intel "Crescent Island" GPUs Worth $20 Billion](https://www.techpowerup.com/356035/chinese-hyperscalers-order-two-million-intel-crescent-island-gpus-worth-usd-20-billion)
- TweakTown: [NVIDIA reportedly halts shipments of four export-compliant GPUs to China](https://www.tweaktown.com/news/115300/nvidia-reportedly-halts-shipments-of-four-export-compliant-gpus-to-china-putting-35b-in-rtx-pro-5500-orders-on-hold/index.html)
- Unite.AI: [NVIDIA suspends China shipments of four export-compliant AI chips](https://www.unite.ai/nvidia-suspends-china-shipments-of-four-export-compliant-ai-chips/)
- Mend: [PyMilvus 3.0.6 Supply Chain Compromise on PyPI](https://www.mend.io/blog/pymilvus-3-0-6-compromise/)
- SafeDep: [pymilvus 3.0.6 Compromised on PyPI](https://safedep.io/blog/pymilvus-pypi-compromise)
- Upwind: [PyMilvus 3.0.6 Supply Chain Attack: The Credential Stealer That Crashes Before It Sends](https://www.upwind.io/blog/mdr/pymilvus-3-0-6-supply-chain-attack-the-credential-stealer-that-crashes-before-it-sends)
- Cybersecurity News: [PyMilvus 3.0.6 Supply Chain Attack Targets AWS, GitHub and AI Developer Credentials](https://cybersecuritynews.com/pymilvus-3-0-6-supply-chain-attack/)
- The Hacker News: [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)
- Brandefense: [W3C HTML Validator Breach: Patch and Reset](https://brandefense.io/security-news/w3c-html-validator-breach-response/)
- MLQ: [Over 5,000 fake agent skills gamed skills.sh rankings to spread a Windows stealer](https://mlq.ai/news/over-5000-fake-agent-skills-gamed-skillssh-rankings-to-spread-a-windows-stealer/)
- Aviatrix: [5,000 Fake AI Agent Skills on skills.sh Deliver Windows Infostealer](https://aviatrix.ai/threat-research-center/fake-ai-agent-skills-skillssh-windows-infostealer-2026/)
- TechCrunch: [FTC sues Roblox for allegedly deceiving parents about child safety](https://techcrunch.com/2026/12/22/ftc-sues-roblox-for-allegedly-deceiving-parents-about-child-safety/)
- ABC News: [FTC sues Roblox, alleging it misled parents on child safety](https://abcnews.com/GMA/News/FTC-sues-roblox-parents-child-safety/story?id=139120121)
- The Next Web: [FTC sues Roblox and CEO David Baszucki over chat filters and COPPA](https://thenextweb.com/news/ftc-sues-roblox-baszucki-child-safety-coppa)
- FTC: [Roblox complaint (PDF)](https://www.ftc.gov/system/files/ftc_gov/pdf/2523015robloxcomplaint.pdf)
- Yahoo News (Reuters): [Japan plans curbs on overseas access to data centre computing power](https://www.yahoo.com/news/articles/japan-plans-curbs-overseas-access-104933948.html)
- Free Malaysia Today (Reuters): [Japan plans curbs on overseas access to data centre computing power](https://www.freemalaysiatoday.com/category/world/2026/12/22/japan-plans-curbs-on-overseas-access-to-data-centre-computing-power)
