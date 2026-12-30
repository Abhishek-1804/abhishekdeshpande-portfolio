---
title: "Gemini Got Copied, and Claude Got Caught Checking Your PC"
date: 2026-12-30T01:05:00-07:00
draft: false
tags: ["tech news", "ai", "google", "gemini", "anthropic", "claude", "privacy", "meta", "security", "data breach", "citrix", "ansible", "supply chain", "open source", "linux", "papercut"]
---

```
┌──────────────────────────────────────┐
│  $ ./tuesday --recap                 │
│                                      │
│  google .... gemini code copied      │
│  claude .... hidden device check     │
│  meta ...... a tape from the summer  │
│  citrix .... christmas eve breach    │
│  galaxy .... offline since dec 26    │
│                                      │
│  copied, caught, taped, rotated      │
└──────────────────────────────────────┘
```

Someone used an employee's credential to copy code from two of Google's Gemini 4 models over Christmas, and Anthropic got caught running a hidden device check inside Claude Desktop. Meanwhile, Meta's AI chief is apologising for a leaked tape, and Citrix and Ansible Galaxy are telling people to rotate their keys.

---

## 1. Someone Walked Off With Gemini 4 Code

On **Tuesday, December 29**, **Google** said an attacker had copied code from two of its **Gemini 4** models during a break-in over Christmas. Alphabet reported it to the SEC the same day.

- **What happened:** on **December 24** and **25**, an attacker got into *"a standalone cloud testing environment"* hosting Gemini models. They *"exploited a vulnerability involving an employee credential"* and got copies of code from versions of **Gemini 4 Hydrogen** and **Gemini 4 Carbon**, two models that are already widely available.
- **What Google says wasn't hit:** it found no signs of model tampering, insider involvement, or access to customer, user or training data, and no sign the attacker reached its other models, including unreleased next-generation ones.
- **The response:** Google's security teams blocked the attacker's access, and it's working with law enforcement to identify who did it.
- **The filing:** Alphabet filed an 8-K under **Item 1.05**, the SEC's rule for material cybersecurity incidents. It didn't say what makes the theft material or put a cost on it.
- **Not said:** what the copied code includes, whether model weights were part of it, what exactly the credential flaw was, or who's behind it.
- **The model:** Hydrogen came out in **November**. Its model card says it doesn't reach Google's critical capability levels for cyberattacks or CBRN weapons, but does reach the *alert thresholds* for both, the early-warning line set below them.
- **Before this:** in **February**, Google said one campaign had sent Gemini more than **100,000** prompts trying to clone it, a "distillation attack" that came in through the front door.

```
feb: "100,000 prompts to clone gemini"
dec: "one employee credential"
sec: "item 1.05, please"
```

**Why it matters:** AI labs have spent the year worrying about rivals copying their models from the outside, by asking them lots of questions. This time someone simply logged in. Model code is about the most valuable thing an AI lab owns, and one security CEO called this the first publicly known theft of code from a leading AI company. The big open question is weights: code is the recipe, weights are the trained model itself, and Google's disclosure only mentions code.

---

## 2. Claude Desktop Had a Hidden Device Check

**Anthropic** has confirmed that a hidden component in **Claude Desktop**, called **"Umber Finch"**, quietly inspected some users' computers this month. It's now switched off, after outside developers found it and a weekend of backlash.

- **Who found it:** developers behind **LiteLoaderCC**, an unofficial plugin tool for Claude Desktop, ran the encrypted component offline and published what it could do. **Axios** also found it in a weekend review of the Mac and Windows apps.
- **What Anthropic says:** the test ran from **December 15** to **27** on fewer than **10%** of **Free, Pro, Max and Ultra** accounts using the desktop app, *"to help us catch account farms and people who resell access to Claude."* Team, Enterprise and API accounts weren't included, and neither was Claude Code in the terminal.
- **What it collected, per Anthropic:** device identifiers such as machine IDs, hardware serial numbers and public keys from the TPM security chip (hashed on the computer before sending), plus hardware specs and work or school device-management details. It says the check didn't read chats, documents or anything users typed.
- **What researchers say it could do:** run **153** system checks across **136** data fields, including network ports and installed security tools. Axios found it could count key presses, clicks and mouse movements inside Claude, and couldn't find a way to opt out.
- **The admission:** Anthropic says the code was broader than the test needed. **Addy Osmani**, who works on Claude Code, wrote on X: *"It didn't read your chats, and we've turned off the test,"* adding, *"I've asked that we hold a higher bar in the future."*
- **The cleanup:** Anthropic is deleting the data it collected, except where the law requires it to keep some, and asks users to update to Claude Desktop **20.3155.2**, which removes the code.
- **The backlash:** threads like "Time to DeClaude" and "Check if Claude's trojan ran on your device" filled Hacker News's front page on Tuesday. Some developers and security leaders are cancelling their subscriptions, Axios reports, without saying how many. CrowdStrike CEO **George Kurtz** posted: *"Trust. Earned in drips. Lost in buckets."*
- **Not said:** how many accounts were actually checked, and whether the results were used to suspend anyone.

```
anthropic: "it didn't read your chats"
axios:     "it could count your clicks"
kurtz:     "lost in buckets"
```

**Why it matters:** account farms reselling cheap access are a real problem for every AI company, and trying to catch them is fair. But an encrypted, undisclosed scanner inside a desktop app is a bad way for customers to find out, especially for a company that sells itself on being the careful one. AI desktop apps are asking for more and more access to our machines, and that only works if people trust what's running. If you manage Claude Desktop at work, check that everyone is on the new version.

---

## 3. Meta's AI Chief Apologises for a Leaked Tape

**The New York Times** has published audio of **Alexandr Wang**, Meta's chief AI officer, speaking at a private event for startup founders last summer. On **Tuesday**, he apologised on X.

- **The tape:** a **45**-minute discussion at an event hosted by venture firm **Greenoaks**. The Times says it obtained and verified the recording.
- **What he said:** that AI is going to be better at building businesses than humans, and that big tech companies could slowly hollow out society and the economy. He also called humans *"so stupid"* and used an ableist slur.
- **First response:** Wang told the Times he'd been asked to explore provocative scenarios. *"These excerpts are clearly taken out of context,"* he said.
- **The apology:** on X, he called his language *"totally dumb and wrong"*, while saying he still believes the risks can be mitigated. He didn't say which remarks were taken out of context.
- **The host:** Greenoaks called it "disappointing" that an off-the-record founder discussion was framed as Wang's actual worldview, and alleged that someone recorded it illegally.
- **Not said:** per reports so far, Meta hasn't announced any action, and Mark Zuckerberg hasn't commented publicly.

```
the tape:  "humans are so stupid"
wang:      "totally dumb and wrong"
greenoaks: "that was off the record"
```

**Why it matters:** in public, big tech pitches AI as something that makes everyone more productive. In private, one of its most senior AI executives told a room of founders it will be better than them at their own jobs. Wang says the clips are out of context, and the full 45 minutes isn't public. But workers, voters and lawmakers are already asking who AI is being built for, and this hands them a quote.

---

## 4. Citrix's Cloud Was Breached Through a Bug Everyone Knew About

On **Monday, December 28**, **Citrix** said an attacker broke into the production environment of its **Citrix Endpoint Management (CEM)** cloud service on **December 24** and copied customer data.

- **The way in:** **CVE-2026-90436**, a flaw in **Apache Axis 1.4**, an unmaintained web services component that dates back to 2006. The flaw was made public on **November 6**, and CISA added it to its list of actively exploited vulnerabilities on **November 18**.
- **How far they got:** the attacker took over one cloud server, then reached service credentials, customer databases and backups.
- **What's exposed:** reports list contact details plus the secrets customers stored in the service: certificates, API keys, Active Directory and Microsoft Entra ID credentials, and VPN and Wi-Fi passwords. Citrix is treating every credential stored for an affected customer as exposed, even encrypted ones.
- **Citrix's fix:** it cut off the attacker, rebuilt the service on new servers, replaced the keys and certificates it manages, and removed the flawed component. Some, not all, cloud customers were affected, and Citrix has notified them directly.
- **What to do:** if you use the CEM cloud service, rotate the credentials, keys and tokens you stored in it, such as Apple VPP and DEP tokens and the LDAP bind password, and watch for phishing that uses the stolen contact details.
- **Self-hosted too:** the breach didn't touch self-hosted **XenMobile Server**, but attackers are exploiting the same flaw against unpatched ones. Citrix's advisory lists the fixed versions.
- **Not said:** how many customers were hit, who did it, and whether any of the stolen credentials have been used.

```
nov 6:   axis flaw goes public
nov 18:  cisa: "it's being exploited"
dec 24:  citrix's own cloud: "oh"
```

**Why it matters:** a device-management service holds the keys to every phone and laptop a company hands out, so its stored secrets are worth a lot. And this wasn't a zero-day: the flaw was public for seven weeks and on CISA's exploited list for five. Customers can patch their own servers, but they can't patch their vendor's cloud. All they can do now is rotate.

---

## 5. Ansible Galaxy Goes Dark

**Ansible Galaxy**, the public hub where people share Ansible roles and collections, has been offline since **December 26**. On **Monday, December 28**, the Ansible community confirmed that a security incident was behind it.

- **What Ansible says:** it took the site offline, rotated credentials and invalidated all Galaxy sessions. The site stays down while the investigation runs.
- **What Lava says:** security firm **Lava**, which reported the breach, says an attacker used an unknown flaw in Galaxy's import worker, the part that processes new uploads, on **December 7**. From there, Lava says, they reached production systems, including administrator credentials and users' GitHub OAuth tokens.
- **Not confirmed:** the Ansible team hasn't endorsed Lava's account of the flaw. Red Hat and the Ansible team haven't said whether any published collection was changed, whether any GitHub tokens left Galaxy, or when it'll be back.
- **What to do (per Lava):** if you've ever signed in to Galaxy with GitHub, revoke the "Ansible Galaxy" OAuth app in your GitHub settings and replace your Galaxy API tokens. Check collections you've pulled since December 7, including through mirrors and caches.
- **The catch:** Galaxy's community content isn't signed, so a signature check won't tell you whether something was tampered with.

```
dec 7:   someone gets in
dec 26:  someone notices
dec 28:  everyone gets told
```

**Why it matters:** package registries are a favourite target because one break-in can reach everyone who installs from them, and Ansible playbooks often run as root on the servers they manage. By Lava's timeline, the attacker had almost three weeks before anyone noticed. Until Red Hat says more, treat anything you pulled from Galaxy this month as unverified.

---

## In Case You Missed It

- **PaperCut's fix is out:** PaperCut NG and MF **26.0.8** and **25.0.15** are now available through the in-product upgrade check. Per Security Online, **24.x** and older get no fix, so those need to move to version 26 first. Attackers were using these flaws before the patch, so update now if you run either one.
- **Linux man-pages are on pause:** maintainer **Alejandro Colomar** has stopped his work on the Linux man-pages and the shadow project, "temporarily and indefinitely", because the funding isn't there. It's the second time, after a pause in September 2024, and he says he's open to new sponsors. It made Hacker News's front page on Tuesday.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Google | Gemini 4 Hydrogen and Carbon code copied using an employee credential | "item 1.05, please" |
| Anthropic | Hidden Claude Desktop device check on <10% of consumer accounts, now off | lost in buckets |
| Meta | Wang apologises for leaked tape from a founders' event | totally dumb and wrong |
| Citrix | CEM cloud breached on Christmas Eve through a known Axis flaw | rotate everything |
| Ansible Galaxy | Offline since Dec 26; Lava says the break-in began Dec 7 | check what you pulled |

Rotate whatever your device manager and Galaxy were holding, update Claude Desktop, and maybe assume the summer retreat is being recorded. See you tomorrow. 🔄

---

## Sources

- Google: [Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- SEC: [Alphabet Inc. Form 8-K](https://www.sec.gov/Archives/edgar/data/0001652044/000165204426000091/goog-20261224.htm)
- CNBC: [Google says attacker stole code of Gemini AI models in cyber breach](https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html)
- 9to5Google: [Google suffers 'cyber intrusion' over Christmas, Gemini Carbon & Hydrogen code stolen](https://9to5google.com/2026/12/29/google-intrusion-gemini-copied/)
- Yahoo Tech: [Google says hacker stole code of two widely available Gemini AI models in data breach](https://tech.yahoo.com/ai/gemini/articles/google-says-hacker-stole-code-180948417.html)
- ABC News: [Google says hacker stole code of two Gemini AI models in data breach](https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416)
- The Next Web: [Google says a hacker stole Gemini 4 Carbon and Hydrogen code](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)
- Moneywise: [Google says a hacker stole code from two Gemini AI models, a first for the sector](https://moneywise.com/news/top-stories/google-gemini-ai-hacker-code-theft-cybersecurity)
- Google DeepMind: [Gemini 4 Hydrogen model card](https://deepmind.google/models/model-cards/gemini-4-hydrogen/)
- NBC News: [Google says attackers used 100,000+ prompts to try to clone AI chatbot Gemini](https://www.nbcnews.com/tech/security/google-gemini-hit-100000-prompts-cloning-attempt-rcna258657)
- Forbes: [What Is Umber Finch? Anthropic Shuts Down Claude Desktop Tracking Tool](https://www.forbes.com/sites/maryroeloffs/2026/12/29/anthropic-shuts-down-claude-tracking-tool-after-users-cancel-subscriptions/)
- The Decoder: [Anthropic apologizes for secretly collecting Claude users' device data and says it's deleting it](https://the-decoder.com/anthropic-apologizes-for-secretly-collecting-claude-users-device-data-and-says-its-deleting-it/)
- The Next Web: [Anthropic's Osmani apologises for hidden check on Claude users' devices](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)
- The Mac Observer: [Anthropic Confirms Claude Device Check Affected Fewer Than 10% of Personal Desktop Accounts](https://www.macobserver.com/news/anthropic-confirms-claude-device-check-affected-fewer-than-10-of-personal-desktop-accounts/)
- Security Affairs: [Claude Desktop Secretly Collected 136 Device Data Fields, Researchers Find](https://securityaffairs.com/206760/ai/claude-desktop-secretly-collected-136-device-data-fields-researchers-find.html)
- Yahoo Tech (Tom's Hardware): [Anthropic disables hidden Claude Desktop device-inspection test following 'spyware' accusations](https://tech.yahoo.com/ai/claude/articles/anthropic-disables-hidden-claude-desktop-150500060.html)
- Cybernews: [Anthropic shuts down Claude device-scanning test, admits it went too far](https://cybernews.com/security/anthropic-claude-desktop-umber-finch-tracking/)
- Yahoo Finance: [Claude Users Are Canceling in Anger, but Anthropic Investors Are Not Selling](https://finance.yahoo.com/markets/stocks/articles/claude-users-canceling-anger-anthropic-170713023.html)
- Stocktwits: [CrowdStrike CEO Says Anthropic Lost 'One Big Bucket' Of Trust After Undisclosed PC Inspection Tool](https://stocktwits.com/news-articles/markets/equity/crowd-strike-ceo-says-anthropic-lost-one-big-bucket-of-trust-after-undisclosed-pc-inspection-tool/cNdMvNeRaag)
- CNBC: [Claude Desktop privacy backlash tests Anthropic's safety pitch](https://www.cnbc.com/2026/12/30/anthropic-claude-privacy-backlash.html)
- Hacker News front page archive: [Tuesday, 29 December 2026](https://hn.urlbox.com/day/2026-12-29)
- Bloomberg: [Meta AI Chief Apologizes for 'Totally Dumb' Remarks to Founders](https://www.bloomberg.com/news/articles/2026-12-30/meta-ai-chief-apologizes-for-totally-dumb-remarks-to-founders)
- TechCrunch: [Meta has been selling a sunny story about AI, but in private, its chief AI officer painted a different picture](https://techcrunch.com/2026/12/29/meta-has-been-selling-a-sunny-story-about-ai-but-in-private-its-chief-ai-officer-painted-a-different-picture/)
- The Hill: [Meta's Alexandr Wang faces backlash for private remarks on AI](https://thehill.com/policy/technology/6307099-meta-executive-alexandr-wang-ai-comments/)
- Fox Business: [Meta AI chief apologizes for 'dumb and wrong' language after leaked audio surfaces](https://www.foxbusiness.com/technology/meta-ai-chief-apologizes-dumb-wrong-language-after-leaked-audio-surfaces)
- South China Morning Post: [Meta AI chief Wang apologises for language after 'humans are so stupid' leak](https://www.scmp.com/news/world/united-states-canada/article/3379757/meta-ai-chief-wang-apologises-language-after-humans-are-so-stupid-leak)
- The National: [Meta AI chief Alexandr Wang is 'sorry' for comments made about humans during tech event](https://www.thenationalnews.com/future/technology/2026/12/29/alexandr-wang-comments-ai-meta-controversy/)
- The Philadelphia Inquirer: [At private retreat, Meta AI chief called humans stupid, said AI will supplant them](https://www.inquirer.com/news/nation-world/meta-ai-chief-private-speech-ai-replace-humans-alexandr-wang-zuckerberg-20261229.html)
- Citrix: [Security Advisory for Impact of CVE-2026-90436 on Citrix Endpoint Management - XenMobile Server](https://support.citrix.com/external/article/CTX697472/citrix-security-advisory-for-impact-of-c.html)
- CyberScoop: [Citrix confirms Endpoint Management cloud breach and customer data theft](https://cyberscoop.com/citrix-endpoint-management-cloud-breach-cve-2026-90436-apache-axis/)
- SecurityWeek: [Citrix Cloud Service Hacked via Known Apache Vulnerability](https://www.securityweek.com/citrix-cloud-service-hacked-via-known-apache-vulnerability/)
- CSO Online: [Citrix cloud breach exposes customer data, triggers widespread credential reset warning](https://www.csoonline.com/article/4265519/citrix-cloud-breach-exposes-customer-data-triggers-widespread-credential-reset-warning.html)
- The Hacker News: [Citrix Says Hacker Stole Customer Data in Endpoint Management Cloud Breach, Urges Credential Rotation](https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html)
- TechRadar: [Citrix confirms hackers hit its Endpoint Management service, stole sensitive data, including credentials and API keys](https://www.techradar.com/pro/security/citrix-confirms-hackers-hit-its-endpoint-management-service-stole-sensitive-data-including-credentials-and-api-keys)
- BleepingComputer: [Red Hat takes Ansible Galaxy offline following security breach](https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/)
- Lava: [Ansible Galaxy Registry Breach: Full Technical Details](https://lava.security/blog/ansible-galaxy-zero-day-breach)
- StepSecurity: [Ansible Galaxy Compromise: What We Verified Across 1,026 Collection Versions, and How to Check Your Exposure](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure)
- The Next Web: [Ansible Galaxy was breached weeks ago, security firm Lava says](https://thenextweb.com/news/ansible-galaxy-breach-lava-security-red-hat-offline)
- Neowin: [Red Hat takes its community hub Ansible Galaxy offline following security breach](https://www.neowin.net/news/red-hat-takes-its-community-hub-ansible-galaxy-offline-following-security-breach/)
- PaperCut: [PaperCut NG/MF security bulletin, 29 December 2026](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/)
- Security Online: [PaperCut security update, December 29](https://securityonline.info/papercut-security-update-december-29/)
- It's FOSS: [Linux man-pages Future is Uncertain as Maintainer Stops Work Due to Lack of Funding](https://itsfoss.com/news/linux-man-pages-maintainer-stops-work/)
- Security Online: [Linux man-pages maintainer halts work over funding](https://securityonline.info/linux-man-pages-maintainer-funding/)
