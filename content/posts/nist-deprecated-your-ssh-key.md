---
title: "Happy New Year, NIST Just Deprecated Your SSH Key"
date: 2027-01-01T01:05:00-07:00
draft: false
tags: ["tech news", "ai", "security", "cryptography", "post-quantum", "nist", "nsa", "anthropic", "google", "cyberattacks", "france", "data breach", "fcc", "space", "data centers", "grok", "zoho", "samsung", "sk hynix", "memory", "chips"]
---

```
┌──────────────────────────────────────┐
│  $ ./thursday --recap                │
│                                      │
│  nist ...... ed25519 deprecated      │
│  anthropic . hackers tried, failed   │
│  france .... passport site offline   │
│  starcloud . 88,000 sats approved    │
│  grok 5 .... invite-only beta        │
│                                      │
│  new year, new keys                  │
└──────────────────────────────────────┘
```

Five US agencies just named the encryption most at risk from maths that AI labs discovered, and NIST deprecated Ed25519 and P-256, the curves behind a lot of SSH keys and TLS certificates. Meanwhile, Anthropic says hackers tried to break in the same week Google was robbed, France pulled its passport website offline, and the FCC approved 88,000 data-center satellites.

---

## 1. The Feds Name the Encryption AI Puts at Risk

On **Wednesday, December 30**, five US agencies, the **NSA**, **CISA**, **NIST**, the **ODNI** and the White House's **ONCD**, named the public-key cryptography most at risk from mathematical discoveries made by American frontier AI labs.

- **Fix these now:** the **Digital Signature Algorithm (DSA)**, deprecated **Diffie-Hellman** groups (including IKE groups **22**, **23** and **24**, used by VPNs), and **pairing-based** elliptic-curve cryptography, which shows up in some blockchain signatures, Ethereum's among them, and in some zero-knowledge proof systems.
- **Then these:** elliptic curves over prime fields other than **P-384** and **P-521**. That includes **ECDH** and **ECDSA** on **P-256**, and **Ed25519**, some of the most widely used curves on the internet. Ed25519 is the default key type in OpenSSH's `ssh-keygen`.
- **NIST's new dates:** the same day, NIST deprecated elliptic curves under **384 bits**, including P-256 and Ed25519. After **December 31, 2027**, they're disallowed, except for verifying existing signatures and recovering keys for data they already protect. RSA and the bigger curves are deprecated after **2028**, and all quantum-vulnerable public-key algorithms are set to be generally disallowed after **2032**. NIST's earlier plan didn't disallow them until **2035**.
- **No quantum computer needed:** per Nextgov, officials said the labs' techniques can shortcut working out a private key from public values, and some of the attacks don't need a quantum computer at all. Some attacks on the first three families would take comparatively few resources.
- **Not said:** how the maths works, which labs found it, and whether China or anyone else has reproduced it. The agencies say their view *"has not changed"* since their first warning on **December 2**: this isn't an immediate, widespread threat. No agency has reported a practical break of P-256 or Ed25519.
- **Browsers are already moving:** Chrome and Firefox announced this month that they'll stop trusting certificate authorities with P-256 keys on **March 15, 2027**. Website certificates with P-256 keys aren't affected by that change.
- **Your laptop:** nothing stops working today, and existing Ed25519 SSH keys keep working. NIST's dates bind US federal systems, and much of the industry follows its lead.

```
dec 2:   "ai labs found something"
dec 30:  "dsa, p-256, ed25519..."
2027:    "no new ones after this year"
```

**Why it matters:** for years, "post-quantum" meant a project for the 2030s, waiting on a quantum computer that doesn't exist yet. Now the US government says AI-found maths is the reason to hurry, and NIST has pulled its deadline for the most common curves forward to the end of **2027**. Start with the easy wins: old VPNs still offering DSA or deprecated Diffie-Hellman groups, then work out everywhere you rely on P-256 and Ed25519.

---

## 2. Anthropic Says Hackers Came for It Too

On **Wednesday, December 30**, **Reuters** reported, citing a person familiar with the matter, that **Anthropic** detected and stopped attempts to break into its systems similar to the ones **Google** disclosed the day before.

- **What the source said:** there's no sign anything was stolen, and no impact on Anthropic's source code, customer or employee data, models or model weights.
- **Same attacker?** Reuters couldn't establish whether the same group was behind both. Google said someone used a flaw involving an employee credential to copy code from two **Gemini 4** models on **December 24** and **25**.
- **Amodei's answer:** CEO **Dario Amodei** confirmed on X that Anthropic hadn't been compromised, and wrote: *"Anthropic is making security its top priority in the new year."* Amodei said the company has been moving some of its best capabilities staff to security over the last few months, and plans to step that up in January.
- **The ask:** Amodei urged AI companies to greatly ramp up their security spending, even if it slows down model development, and said Anthropic broadly supports legislation tying the amount of compute available for AI research to clear security milestones or standards. No bill or standard was named.
- **Awkward timing:** it's the same week Anthropic was caught running a hidden device check inside Claude Desktop.
- **The market:** cybersecurity stocks rose on Wednesday, with **Okta**, **Zscaler** and **CrowdStrike** among the gainers, as the string of hacks deepened fears that AI is making attacks harder to stop.

```
google:    "they copied gemini code"
anthropic: "they tried us too"
dario:     "security is our top priority"
```

**Why it matters:** two of the biggest AI labs were targeted in the same week, and a lab's model code and weights are worth more than almost anything else in tech right now. Read it alongside story 1: these labs are finding maths that weakens encryption. It's unusual for the head of an AI lab to ask for a law that would cap the industry's compute until its security is good enough. Whether Congress takes up the idea is another matter.

---

## 3. France Takes Its Passport Website Offline

On **Thursday, December 31**, France's interior ministry took **France Titres** offline, the agency formerly known as ANTS that handles ID cards, passports and driving licences online, after confirming a data breach.

- **The timeline:** the intrusion was spotted around **December 29-30**, and driving-licence applications were suspended on Wednesday evening. On Thursday morning, Interior Minister **Laurent Nuñez** told BFMTV there had been an intrusion but no data taken. Later that morning, the ministry confirmed a breach, saying personal data from France Titres' online services appears to have been compromised.
- **How long:** Nuñez says the site stays down until **Monday, January 4**. Until then, nobody can file a new application or track one online.
- **The hacker's claim:** someone says they took **120.4 million** rows from the driving-licence management system and about **70,000** ID and passport scans. That's unverified, and the government hasn't confirmed any of it.
- **Twice this year:** the same site was breached in **April**, when data on about **12 million** people was stolen.
- **Next steps:** the agency has told **ANSSI**, France's cybersecurity agency, and is reporting the breach to the Paris prosecutor. It warned people to watch for messages pretending to come from it.
- **The backdrop:** this is the latest in a run of attacks on the French state, after the land registry breach and the defacement of the National Assembly's website. Prime Minister **Sébastien Lecornu** blamed AI for an *"unprecedented"* wave of attacks on Wednesday.

```
dec 24:  land registry: "data taken"
dec 30:  the pm: "unprecedented"
dec 31:  passports: "back monday"
```

**Why it matters:** passport and ID scans are about the most useful thing a fraudster can steal, because they're what everyone else asks for to prove who you are. France's answer so far is the one Lecornu announced: switch things off and fix them. That works, but it now means people losing real public services for days at a time.

---

## 4. The FCC Approves 88,000 Data-Center Satellites

On **Thursday, December 31**, the **FCC** approved **Starcloud**, an Nvidia-backed startup, to put up to **88,000 satellites** into low Earth orbit that work as data centers.

- **Second of its kind:** the FCC approved SpaceX's **Starmind**, up to **1,000,000** satellites, on **November 25**. **Blue Origin**'s **51,600**-satellite **Project Sunrise** is still waiting for a decision.
- **The design:** five sun-synchronous shells between **600** and **850 km**, talking to each other mostly over optical links rather than radio, with limited radio allowed for backup and emergencies.
- **The deadlines:** first satellite by **December 30, 2033**, **10%** by 2035, half by 2038 and the full constellation by **December 30, 2040**.
- **Waived:** the FCC's Space Bureau waived its surety bond requirement and its processing-round rules for the application.
- **The track record:** Starcloud launched **Starcloud-1** in **November 2025**, carrying an Nvidia **H100**, the first data-center-class GPU in space.
- **Not yet:** this is permission, not satellites. Almost none of the 88,000 exist.

```
nov 25:  spacex:    1,000,000 sats ok'd
dec 31:  starcloud:    88,000 sats ok'd
2040:    "now build them"
```

**Why it matters:** on the ground, AI data centers are running out of power, land and patience from their neighbours. In the right orbit, the sun almost never sets. The regulator keeps saying yes. What's hard now is physics: launching, powering and cooling enough hardware, and keeping that many satellites out of each other's way.

---

## In Case You Missed It

- **Grok 5 is in beta, for a few:** on **Wednesday** evening, **Elon Musk** said on X that a beta of **Grok 5** is open to a select number of users. It's the model that was being tested inside SpaceX, Tesla and a few partners as **Grok 4.8**. Musk says it beats publicly released frontier models on some Tesla and SpaceX engineering benchmarks, but hasn't published scores, and there's no public release date.
- **Zoho got phished:** **Zoho** said on **December 30** that attackers took over two employees' accounts through social engineering and copied customer records: names, job titles, emails, phone numbers, company addresses, and subscription, billing and contract details. Zoho says passwords, login tokens, card and bank numbers, and the data customers keep in Zoho apps weren't exposed. It hasn't said how many customers are affected. Expect convincing fake Zoho invoices.
- **Memory stocks had a rough quarter:** on Korea's last trading day of 2026, **Samsung** closed out a fall of about **34%** for the fourth quarter, its worst quarter since **2000**, and **SK hynix** fell about **37%**, its worst since **2008**, on fears that memory prices are peaking. The same day, SK hynix disclosed it will buy about **€6.5 billion** (around **$6.9 billion**) of ASML chipmaking machines through **2028**.
- **The chip law arrives:** the **Export Controls Modernization Act**, which Trump declined to sign but didn't veto, becomes law on **January 1** or **2**, depending on the count. It bars exports of Nvidia's most advanced **Blackwell** chips to China and requires location checks on exported AI chips.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| US agencies | DSA, old Diffie-Hellman, pairing crypto "fix now"; P-256 and Ed25519 next | new year, new keys |
| NIST | Curves under 384 bits disallowed for new use after 2027 | 2035 became 2027 |
| Anthropic | Foiled break-in attempts the week Google was robbed; Amodei wants security laws | security first in 2027 |
| France | Passport and ID site offline until Monday after a confirmed breach | back monday |
| Starcloud | FCC OKs up to 88,000 data-center satellites | cloud, literally |
| Grok 5 | Invite-only beta, no published scores | scores not included |

Check what your VPN still negotiates, find out where you use P-256 and Ed25519, and don't pay any Zoho invoice you weren't expecting. Happy 2027. 🔑

---

## Sources

- The Record: [NSA, CISA, DNI, NIST specify four cryptologic algorithms for upgrades](https://therecord.media/nsa-cisa-dni-nist-specify-four-cryptologic-algorithms-for-upgrades)
- Nextgov/FCW: [US officials detail cryptography most at risk from recent AI labs' discoveries](https://www.nextgov.com/cybersecurity/2026/12/us-officials-detail-cryptography-most-risk-recent-ai-labs-discoveries/418028/)
- CyberScoop: [Federal agencies warn: mitigate some encryption algorithms immediately](https://cyberscoop.com/federal-agencies-warn-mitigate-encryption-algorithms-post-quantum-immediately/)
- SiliconANGLE: [US agencies name the cryptographic algorithms most at risk from AI lab discoveries](https://siliconangle.com/2026/12/30/us-agencies-name-the-cryptographic-algorithms-most-at-risk-from-ai-lab-discoveries/)
- NIST CSRC: [Accelerating the cryptographic algorithm transition](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- NIST CSRC: [Cryptographic Algorithm Transitions](https://csrc.nist.gov/projects/crypto-transitions)
- Tom's Hardware: [NSA, CISA, and NIST confirm AI discovered weaknesses in public-key cryptography](https://www.tomshardware.com/tech-industry/cyber-security/nsa-cisa-and-nist-confirm-ai-discovered-weaknesses-in-public-key-cryptography-us-government-urges-immediate-mitigation-as-chrome-and-firefox-prepare-to-drop-p-256-certificates-by-march-2027)
- The Record: [Feds: AI firms disclosed 'recent discoveries' on cryptography; NSA wants quicker move to quantum resistance](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance)
- Reuters (via U.S. News): [Exclusive: Anthropic saw unsuccessful hacking attempts around same time as Google AI breach, source says](https://money.usnews.com/investing/news/articles/2026-12-30/exclusive-anthropic-saw-unsuccessful-hacking-attempts-around-same-time-as-google-ai-breach-source-says)
- Dario Amodei on X: ["Anthropic is making security its top priority in the new year"](https://x.com/DarioAmodei/status/2138418069097906601)
- TechXplore: [Anthropic CEO says hack prevented, days after Google code stolen](https://techxplore.com/news/2026-12-anthropic-ceo-hack-days-google.html)
- SiliconANGLE: [Anthropic reportedly fends off intrusion attempts after Google model theft](https://siliconangle.com/2026/12/30/anthropic-reportedly-fends-off-intrusion-attempts-after-google-model-theft/)
- Security Affairs: [AI Giants Under Attack: Google Suffers Data Theft, Anthropic Stops Intrusion](https://securityaffairs.com/206971/ai/ai-giants-under-attack-google-suffers-data-theft-anthropic-stops-intrusion.html)
- Yahoo Finance: [AI threats send CrowdStrike, Okta, and other cybersecurity stocks higher](https://finance.yahoo.com/markets/article/ai-threats-send-crowdstrike-okta-and-other-cybersecurity-stocks-higher-191155957.html)
- France 24: [France takes down ID and passport website as a precaution after hacks](https://www.france24.com/en/france/20261231-france-takes-down-id-and-passport-website-after-latest-data-breach)
- CP24: [France ID card website offline after data breach, ministry says](https://www.cp24.com/news/world/2026/12/31/france-id-card-website-offline-after-data-breach-ministry-says/)
- Arab News: [France ID card website offline after data breach, ministry says](https://www.arabnews.com/world/france-id-card-website-offline-after-data-breach-ministry-3018438)
- SpaceNews: [FCC approves Starcloud's orbital data center constellation](https://spacenews.com/fcc-approves-starclouds-orbital-data-center-constellation/)
- Via Satellite: [FCC Approves Starcloud's Data Center in Space Constellation of 88,000 Satellites](https://www.satellitetoday.com/connectivity/2026/12/31/fcc-approves-starclouds-data-center-in-space-constellation-of-88000-satellites/)
- GeekWire: [FCC approves Starcloud's plan for 88,000 data center satellites](https://www.geekwire.com/2026/fcc-authorizes-starcloud-88000-data-center-satellites/)
- The Hill: [FCC approves up to 88,000 satellites for second set of data centers in space](https://thehill.com/policy/technology/6310443-fcc-space-x-data-centers-plan-approval/)
- Engadget: [FCC grants second approval for an orbital AI data center](https://www.engadget.com/2361524/fcc-grants-second-approval-orbital-ai-data-center/)
- Yahoo Finance: [Musk Promised a Grok Beta Right After the Holiday. Grok 5 Beat the Year-End Clock, but the Public Still Waits](https://finance.yahoo.com/technology/ai/articles/musk-promised-grok-beta-holiday-162056221.html)
- The Defiant: [Musk Says Grok 5 Beta Is Open to a Select Group of Users](https://thedefiant.io/frontier/ai/musk-says-grok-5-beta-is-open-to-a-select-group-of-users)
- The Hacker News: [Zoho Confirms Hackers Stole Customer Data After Compromising Two Employee Accounts](https://thehackernews.com/2026/12/zoho-confirms-hackers-stole-customer.html)
- SecurityWeek: [Zoho Customer Data Exfiltrated in Social Engineering Attack](https://www.securityweek.com/zoho-customer-data-exfiltrated-in-social-engineering-attack/)
- CyberInsider: [Zoho discloses customer data breach after employee accounts compromised](https://cyberinsider.com/zoho-data-breach-exposes-customer-records/)
- Tech Times: [Samsung, SK Hynix Stocks Sink 34% and 37% in Fourth Quarter as Analysts Forecast Memory Price Peak](https://www.techtimes.com/articles/333180/20261230/samsung-sk-hynix-stocks-sink-34-37-fourth-quarter-analysts-forecast-memory-price-peak.htm)
- Korea JoongAng Daily: [Falling memory prices rattle Samsung, SK hynix investors as peak fears grow](https://www.koreajoongangdaily.com/business/falling-memory-prices-rattle-samsung-sk-hynix-investors-as-peak-fears-grow/13032015)
- The Standard: [SK Hynix to buy US$6.9 billion worth of DUV chipmaking tools from ASML](https://www.thestandard.com.hk/innovation/article/352696/SK-Hynix-to-buy-US69-billion-worth-of-DUV-chipmaking-tools-from-ASML)
- CBS News: [What's in the chip bill that Trump says he won't sign?](https://www.cbsnews.com/news/trump-chip-law-export-controls-modernization-act/)
- ABC News: [Trump says he won't sign chip export control bill but will let it become law](https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507)
