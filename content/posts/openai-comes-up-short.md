---
title: "OpenAI Comes Up Short, and Mistral Says Rotate Your Keys"
date: 2026-12-29T01:05:00-07:00
draft: false
tags: ["tech news", "ai", "openai", "mistral", "security", "data breach", "ai agents", "nvidia", "chips", "singapore", "china", "ai regulation", "government", "samsung", "papercut"]
---

```
┌──────────────────────────────────────┐
│  $ ./monday --recap                  │
│                                      │
│  openai ..... under its own target   │
│  mistral .... rotate your keys       │
│  megaspeed .. charged in singapore   │
│  china ...... drafts its ai law      │
│  wyoming .... cyber emergency no. 4  │
│                                      │
│  check the numbers, then the keys    │
└──────────────────────────────────────┘
```

OpenAI fell short of its own fourth-quarter sales targets, the Financial Times reports, and the companies that sell it computing power felt it straight away. Meanwhile, Mistral is telling some users of its Vibe coding agent to change every key they left in its sandboxes, Singapore filed criminal charges against former Nvidia customer Megaspeed, China sent its first national AI law to lawmakers, and Wyoming became the fourth US state this month to declare a cyber emergency.

---

## 1. OpenAI Comes Up Short of Its Own Targets

On **Monday, December 28**, the **Financial Times** reported, citing people familiar with the matter, that **OpenAI**'s fourth-quarter results fell short of its internal targets.

- **The slowdown:** OpenAI's revenue reached an annual pace of about **$50 billion** in the summer, and growth has slowed since. Earlier this month, the Wall Street Journal reported that November's run rate was about **20%** below OpenAI's internal target.
- **The burn:** OpenAI burned **$13.5 billion** in cash in its latest quarter, per the FT, and plans to spend about **$600 billion** on computing through **2030**.
- **The investors:** OpenAI is raising money at a **$1.25 trillion** valuation. Per the FT, investors are questioning that price and doubt a 2027 IPO above **$1 trillion** unless costs come down and revenue picks up.
- **The suppliers:** in premarket trading on Monday, **Oracle** fell **3.6%**, **CoreWeave** **5.6%** and **Nebius** **5.1%**. Some of that faded during the day.
- **The pivot:** in a **December 3** memo reported by Bloomberg, president **Greg Brockman** made "time-discounted revenue", rather than weekly active users, the company's most important metric.
- **Not confirmed:** OpenAI hasn't publicly confirmed the shortfall or said how big it is.

```
old metric: "weekly active users"
new metric: "time-discounted revenue"
ft:         "less than planned"
```

**Why it matters:** OpenAI's revenue pays for a lot of other companies' growth. Oracle, CoreWeave and Nebius sell the computing power behind the AI boom, and investors read OpenAI's numbers as a signal for all of them, so a miss at the top travels down the chain within hours. OpenAI is still growing, just slower than it planned. And with an IPO in sight, it will soon be judged on its numbers in public, not on its own targets.

---

## 2. Mistral: Change Every Key You Left in Vibe

On **Sunday, December 27**, **Mistral AI** confirmed to AFP that an intruder had got into some of the cloud sandboxes behind **Vibe**, its coding and work agent. Affected users had been emailed on **December 24**.

- **What happened:** *"Our investigation has just confirmed unauthorized access by an unidentified third party to a limited number of Vibe sandboxes created on 3 and 4 November 2026,"* the email says. Only sandboxes that were running during the attack were reachable, and Mistral says data shared with Vibe after **November 4** wasn't affected.
- **What may be exposed:** depending on how people used Vibe, source code from GitHub repos, uploaded files, and the content and history of Vibe sessions.
- **The honest bit:** *"We cannot confirm precisely which data was present in each sandbox or what was actually copied."*
- **Mistral's side:** it told AFP the access was contained within hours, the stolen credentials were revoked and the affected sandboxes were shut down.
- **What to do:** replace any API keys, GitHub tokens, SSH keys, cloud credentials and database passwords that were in those sandboxes, remove Vibe's GitHub access if you no longer need it, and check your accounts for anything odd.
- **Not said:** how the attacker got in, when Mistral spotted it, and how many customers were hit.
- **Not the first:** in **May**, a supply-chain attack on the TanStack library led to compromised versions of Mistral's SDK packages being published for a few hours.

```
you:     "here are my repo, keys and secrets"
agent:   "thanks, i'll keep them in my sandbox"
someone: "so will i"
```

**Why it matters:** coding agents only work if you hand them the keys: repo access, API tokens, cloud credentials. That makes their sandboxes a great target, because getting into one gets you everything its owner handed over. And the affected sandboxes were from early November, but the email went out on Christmas Eve, 50 days later. If you gave an agent secrets, assume they can leak, and give it short-lived, narrow ones.

---

## 3. Singapore Files Criminal Charges Against Megaspeed

On **Monday, December 28**, Singapore charged **Megaspeed International**, the cloud company at the center of the Nvidia chip-diversion scandal. It's the first time Megaspeed has faced criminal charges anywhere.

- **The charges:** two counts of conspiring to transfer **576** Nvidia-powered servers, worth about **$161.84 million**, to **Superphi**, another Singapore company.
- **The servers:** one count covers **512** Dell servers (about **$142.8 million**), the other **64** Asus servers (about **$19.04 million**).
- **The alleged chain:** prosecutors say **Aperia International** lied to get the servers. Megaspeed allegedly worked with Aperia in **2024** to pass them on to Superphi, which police say knew they had been obtained by fraud.
- **What kind of case:** the charges are under Singapore's proceeds-of-crime law. They're about handling property obtained by fraud, not about breaking US export rules.
- **The penalty:** up to **S$1 million** per charge, or twice the value of the proceeds, whichever is higher.
- **The bigger probe:** five people and seven companies, Megaspeed included, have now been charged in Singapore's Nvidia server investigation.
- **Megaspeed's side:** it denies wrongdoing. Its lawyers will review the charges before it returns to court on **February 22**.
- **In the US:** on **December 8**, prosecutors in Manhattan unsealed charges against **Shuwei "Sam" Shao**, accusing him of conspiring to divert Nvidia servers to China for Megaspeed. Megaspeed itself hasn't been charged there.
- **The awkward quote:** in **October**, Jensen Huang told Bloomberg that Nvidia had *"studied all their deployments of our GPUs and counted every one."*

```
jensen:    "we counted every one"
singapore: "we counted 576"
megaspeed: "see you in february"
```

**Why it matters:** this lands days before the US chip export bill, with its location checks to catch smuggled chips, becomes law. Singapore is a major hub for Nvidia sales in the region, and it's now treating server diversion as a crime, not a paperwork problem. For anyone buying AI hardware through middlemen, it's a reminder that who ends up with the servers matters as much as who paid for them.

---

## 4. China Sends Its First AI Law to Lawmakers

On **Monday, December 28**, China's State Council submitted a draft **Artificial Intelligence Law** to the Standing Committee of the **National People's Congress** for its first reading, Xinhua reported.

- **The size:** **six** chapters and **81** articles, covering AI development, governance, international cooperation and legal liability.
- **The approach:** a tiered, category-based system of oversight, with special rules for "key" AI technologies.
- **The teeth:** legal liability for failing required security obligations, and for activities that compromise the security of AI systems themselves.
- **The status:** a first reading is an early step, not a vote. The committee's session runs until **December 31**, and Chinese draft laws usually go through more readings and are often published for public comment first.
- **Not public yet:** so far there's only Xinhua's summary. Penalties, and how blame is split between AI developers and the companies that deploy them, aren't spelled out.
- **A long time coming:** the State Council's legislative plan already listed a draft AI law back in **June 2023**. Until now, China has regulated AI piece by piece, with rules for generative AI, labelling of AI-generated content, and an AI clause added to its Cybersecurity Law that took effect on **January 1, 2026**.

```
2023:  "an ai law is on the plan"
2026:  "81 articles, first reading"
world: "can we read it?"
```

**Why it matters:** China would join the EU and South Korea in having one broad national AI law, while the US still has no federal one. A "tiered" system sounds a lot like the EU's risk-based AI Act, but the details matter, and nobody outside Beijing has seen them yet. If you ship AI products in China, watch for the public comment draft.

---

## 5. Wyoming Declares a Cyber Emergency

On **Monday, December 28**, Wyoming Governor **Mark Gordon** declared a state of emergency after a string of cyberattacks on state systems and vendors.

- **What the order does:** the state's homeland security office coordinates the response, the state's IT department (**ETS**) leads the technical work, and the adjutant general may call **Wyoming National Guard** members to state active duty. Officials said five Guard members started on Monday.
- **What happened:** on **December 8**, **CGI**, the vendor that runs part of Wyoming's payroll and payment system, took servers offline after spotting suspicious activity. On **December 20**, attackers hit state web servers, and sites including the governor's were taken offline. Another attack came on **Christmas Day**.
- **The data:** personal information of state employees and members of the public was compromised, the AP reports. How much is unknown, and affected people will be contacted directly.
- **The AI part:** officials said the attackers used *"very sophisticated"* AI tools. They haven't said who's behind it.
- **Fourth this month:** Wyoming follows **Maryland**, **Missouri** and **Kansas**. Earlier this month the AP counted at least **17** states targeted in the wave, which has mostly gone after government portals such as unemployment sites.

```
attacker: "let's try every state at once"
ai:       "on it"
wyoming:  "calling the national guard"
```

**Why it matters:** none of these targets are glamorous: payroll vendors, websites, unemployment portals. That's the problem. AI makes it cheap to hit lots of small, under-staffed systems at once, and state governments run a lot of them. An emergency declaration frees up money and people quickly, and four states have now decided they need one.

---

## In Case You Missed It

- **Samsung got in through a supplier:** documents obtained by a South Korean lawmaker say hackers stole a security certificate from a Samsung supplier's source code repository, then used it to get into internal cloud systems at Samsung's chip division over about **53 hours**, from **December 6** to **8**. About **1,600** phone numbers of executives, staff and others were exposed, **145** of them with names attached. Korea's privacy regulator opened an investigation on **December 23**.
- **PaperCut's fix was due last night:** the fixed versions of PaperCut NG and MF, **26.0.8** and **25.0.15**, were scheduled for **23:00 UTC on Monday** (3 p.m. Pacific, 10 a.m. Tuesday in Sydney). Attackers have been using these flaws since before Christmas, so if you run either one, install the update as soon as it's on PaperCut's site.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| OpenAI | FT: Q4 below internal targets; $13.5B quarterly burn | "less than planned" |
| Mistral | Vibe sandboxes from Nov 3-4 accessed; rotate keys | the agent had your keys |
| Megaspeed | Charged in Singapore over 576 Nvidia servers | "we counted 576" |
| China | 81-article draft AI law gets first reading | can we read it? |
| Wyoming | Cyber emergency, Guard on call, personal data taken | fourth this month |

Rotate whatever you gave your coding agent, patch the print server, and maybe don't plan next year's budget around anyone's revenue targets. See you tomorrow. 🔑

---

## Sources

- Investing.com: [OpenAI revenue growth slows as Q4 results miss targets, FT reports](https://www.investing.com/news/stock-market-news/openai-revenue-growth-slows-as-q4-results-miss-targets-ft-reports-5104252)
- Yahoo Finance: [OpenAI revenue growth slows as Q4 results miss targets, FT reports](https://finance.yahoo.com/technology/ai/articles/openai-revenue-growth-slows-q4-054830540.html)
- Yahoo Finance (Stocktwits): [CRWV, NBIS, ORCL: OpenAI Suppliers Plunge Premarket As AI Lab Reportedly Misses Internal Q4 Target](https://finance.yahoo.com/markets/stocks/articles/crwv-nbis-orcl-openai-suppliers-090457679.html)
- 24/7 Wall St.: [Nebius and CoreWeave Fall 4% as OpenAI Reportedly Misses Its Internal Fourth-Quarter Target and Burns Billions in Cash](https://247wallst.com/investing/2026/12/28/nebius-and-coreweave-fall-4-as-openai-reportedly-misses-its-internal-fourth-quarter-target-and-burns-billions-in-cash/)
- Oninvest: [OpenAI investors doubt 2027 IPO, FT reports. What worries them?](https://en.oninvest.com/article/openai-investors-doubt-2027-ipo-ft-reports-what-worries-them)
- The Motley Fool: [Who's Going to Pay OpenAI's Bills?](https://www.fool.com/investing/2026/12/28/who-s-going-to-pay-openai-s-bills/)
- Bloomberg Government: [OpenAI Tells Staff to Target Revenue as 'North Star' Before IPO](https://news.bgov.com/antitrust/openai-tells-staff-to-target-revenue-as-north-star-before-ipo)
- The Next Web: [OpenAI makes revenue its 'north star' ahead of its planned IPO](https://thenextweb.com/news/openai-brockman-memo-revenue-north-star-ipo)
- TechRadar: ['We cannot confirm precisely what data was present': Mistral reveals security incident hit AI 'vibe' sandboxes](https://www.techradar.com/pro/security/we-cannot-confirm-precisely-what-data-was-present-mistral-reveals-security-incident-hit-ai-vibe-sandboxes)
- SecurityWeek: [Mistral AI Discloses Security Breach Affecting Vibe Users](https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/)
- Neowin: [AI company Mistral urges users to rotate their credentials after suffering data breach](https://www.neowin.net/news/ai-company-mistral-urges-users-to-rotate-their-credentials-after-suffering-data-breach/)
- La Libre (AFP, French): ["Incident de sécurité" en novembre chez Mistral, qui a depuis renforcé sa plateforme](https://www.lalibre.be/dernieres-depeches/2026/12/27/incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-RZYPTXRLSBCMHHQGRK4VVK7GBQ/)
- ActuIA: [Mistral AI warns some Vibe users of an intrusion in early November](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/)
- MACCUS: [Mistral took seven weeks to warn Vibe users an intruder may have copied their code](https://maccus.fr/en/mistral-vibe-breach/)
- Mistral AI: [MAI-2026-002: TanStack supply chain attack affecting Mistral SDK packages](https://docs.mistral.ai/resources/security-advisories/MAI-2026-002)
- CNBC: [Singapore charges former Nvidia customer Megaspeed over $162 million in alleged criminal proceeds](https://www.cnbc.com/2026/12/28/singapore-megaspeed-charges-nvidia-servers.html)
- NBC News: [Singapore formally charges Megaspeed with conspiring to illegally transfer Nvidia chips](https://www.nbcnews.com/world/asia/singapore-formally-charges-megaspeed-conspiring-transfer-nvidia-chips-rcna616693)
- TechCrunch: [Megaspeed now faces criminal charges in Singapore](https://techcrunch.com/2026/12/28/megaspeed-now-faces-criminal-charges-in-singapore/)
- Tom's Hardware: [Singapore charges former Nvidia customer Megaspeed over $162 million AI server smuggling conspiracy](https://www.tomshardware.com/tech-industry/big-tech/singapore-charges-former-nvidia-customer-megaspeed-over-usd162-million-ai-server-smuggling-conspiracy-embattled-firm-faces-fines-up-to-twice-the-alleged-fraud-proceeds)
- CBC News: [Singapore brings criminal charges against Megaspeed for alleged illegal transfer of Nvidia chips](https://www.cbc.ca/news/business/singapore-megaspeed-charged-nvidia-chips-9.7475583)
- Quartz: [Singapore charges Megaspeed over $161.8 million in Nvidia servers](https://qz.com/singapore-megaspeed-charges-nvidia-servers-122826)
- The Next Web: [Megaspeed faces its first criminal charges as Singapore sets a court date](https://thenextweb.com/news/singapore-megaspeed-criminal-charges-proceeds-nvidia)
- Tech Times: [Singapore to charge Nvidia buyer Megaspeed over crime proceeds, not chip exports](https://www.techtimes.com/articles/333000/20261225/singapore-charge-nvidia-buyer-megaspeed-over-crime-proceeds-not-chip-exports.htm)
- Yahoo Finance: [Singapore Charges Megaspeed Over 576 Servers After Jensen Huang Said Nvidia 'Counted Every One' of Its GPUs](https://finance.yahoo.com/markets/stocks/articles/singapore-charges-megaspeed-over-576-190012219.html)
- The Next Web: [US charges Chinese executive with diverting Nvidia servers for Megaspeed](https://thenextweb.com/news/megaspeed-nvidia-indictment-shuwei-shao-super-micro-china)
- BankInfoSecurity: [DOJ Indicts Megaspeed Executive in Nvidia Chip Scheme](https://www.bankinfosecurity.com/doj-indicts-megaspeed-executive-in-nvidia-chip-scheme-a-33650)
- Global Times: [China's draft AI Law submitted to NPC Standing Committee for 1st reading, outlining framework for AI development, governance](https://www.globaltimes.cn/page/202612/1377019.shtml)
- People's Daily: [China's top legislature to consider AI law proposal at year-end session](https://en.people.cn/n3/2026/1222/c90000-20531601.html)
- CGTN: [China's top legislature to review draft AI law, financial bills](https://news.cgtn.com/news/2026-12-24/China-s-top-legislature-to-review-draft-AI-law-financial-bills-1T8LvEZj2mI/p.html)
- Yahoo News: [China calls for 'international cooperation' in new all-encompassing AI bill](https://www.yahoo.com/news/world/articles/china-calls-international-cooperation-encompassing-180000083.html)
- Tech Times: [China AI law heads to lawmakers; generative AI penalties still lean on other statutes](https://www.techtimes.com/articles/332996/20261225/china-ai-law-heads-lawmakers-generative-ai-penalties-still-lean-other-statutes.htm)
- People's Daily: [Draft AI law to be reviewed by China's top legislature](https://en.people.cn/n3/2023/0609/c90000-20029571.html)
- Caixin Global: [China amends cybersecurity law to add first-ever AI clause](https://www.caixinglobal.com/2025-10-29/china-amends-cybersecurity-law-to-add-first-ever-ai-clause-102376988.html)
- Cowboy State Daily: [Wyoming Governor Declares Cyberattack Emergency, Puts National Guard On Call](https://cowboystatedaily.com/2026/12/28/wyoming-declares-state-of-emergency-over-cyberattacks-puts-national-guard-on-call/)
- Cowboy State Daily: [Personal Information Stolen In Wyoming Cyberattacks, State Braces For More](https://cowboystatedaily.com/2026/12/28/personal-data-breached-in-wyo-cyber-attacks-national-guard-activates/)
- WTOP (AP): [Personal data compromised in recent cyberattacks on Wyoming's state servers](https://wtop.com/national/2026/12/personal-data-compromised-in-recent-cyberattacks-on-wyomings-state-servers/)
- KOTA: [Wyoming declares state of emergency after series of cyberattacks](https://www.kotatv.com/2026/12/28/wyoming-declares-state-emergency-after-series-cyberattacks/)
- Oil City News: [Wyoming Gov. Gordon declares state of emergency after cyberattacks](https://oilcity.news/general/2026/12/28/wyoming-governor-gordon-declares-state-of-emergency-after-cyber-attacks/)
- Buckrail: [Gordon declares state of emergency over cyberattacks on Wyo servers](https://buckrail.com/gordon-declares-state-of-emergency-over-cyberattacks-on-wyo-servers/)
- Cowboy State Daily: [Wyoming State Servers Hit By Cyberattack, Second Hack To Affect State In Two Weeks](https://cowboystatedaily.com/2026/12/20/wyoming-state-systems-target-of-second-cyberattack-in-less-than-two-weeks/)
- OPB (AP): [Maryland becomes first state to declare emergency over cyberattacks targeting government agencies](https://www.opb.org/article/2026/12/11/maryland-becomes-first-state-to-declare-emergency-over-cyberattacks-targeting-government-agencies/)
- Security Magazine: [Kansas joins Missouri, Maryland in state of emergency over cyberattacks](https://www.securitymagazine.com/articles/102833-kansas-joins-missouri-maryland-in-state-of-emergency-over-cyberattacks)
- Investing.com: [Samsung cloud systems breached through hacked vendor, lawmaker says](https://ph.investing.com/news/stock-market-news/samsung-cloud-systems-breached-through-hacked-vendor-lawmaker-says-2768748)
- Bangkok Post: [Hackers breached Samsung Electronics' systems by infiltrating vendor](https://www.bangkokpost.com/life/tech/3379311/hackers-breached-samsung-electronics-systems-by-infiltrating-vendor)
- The Kyunghyang Shinmun: [Report on the Samsung Electronics supplier breach](https://www.khan.co.kr/en/article/202612271759017)
- PaperCut: [Advance notice: PaperCut NG/MF security update scheduled for Tuesday 29 December 2026](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/)
