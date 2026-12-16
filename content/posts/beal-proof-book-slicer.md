---
title: "OpenAI Claims a $1M Proof, 43,000 Claudes and Meta's Book Slicer"
date: 2026-12-16T01:00:00-07:00
draft: false
tags: ["tech news", "openai", "anthropic", "meta", "math", "ai agents", "security", "javascript", "copyright", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./wednesday --brief               │
│                                      │
│  openai .... "we proved beal"        │
│  anthropic . 43,000 agents at once   │
│  meta ...... spines off, scan on     │
│  vite ...... steals your ai logins   │
│  nemesiis .. trend micro breached    │
│                                      │
│  prove it, run it, scan it, patch it │
└──────────────────────────────────────┘
```

OpenAI says an unreleased model has proved Beal's conjecture, a math problem with a $1 million prize on it. Meanwhile, Anthropic now runs about 43,000 AI agents for its 5,300 staff, court papers show Meta planned to slice the spines off up to 20 million books, and attackers are stealing Claude Code and Codex logins through a Vite bug.

---

## 1. OpenAI Says Its AI Proved Beal's Conjecture

OpenAI has added four new papers to its public **openai/math** repository on GitHub. The headline one claims a proof of **Beal's conjecture**, a number theory problem that has carried a **$1 million** prize for years.

- **The problem:** if **A^x + B^y = C^z**, where all six are positive whole numbers and **x, y and z are all bigger than 2**, then A, B and C must share a prime factor. Banker and amateur mathematician **Andrew Beal** posed it in **1993**. If it's true, **Fermat's Last Theorem** follows as a bonus.
- **The paper:** **45 pages**, titled *"Beal's conjecture and primes of order three"*, credited only to "OpenAI" and produced by an **unreleased internal model**. The companion papers include a claimed proof of the **Erdős–Mollin–Walsh conjecture** (no three whole numbers in a row are all "powerful").
- **The Lean check:** OpenAI also posted a formal, machine-checkable version in **Lean**. MIT mathematician **Andrew Sutherland** reports it passed every check he ran (reportedly using Claude Code to run them).
- **The catch:** OpenAI's own notes say the Lean proof takes a **different route** from the 45-page paper, and no outside mathematician has vouched for the paper yet. A Lean check also only proves the statement you typed in, so someone still has to confirm it really is Beal's conjecture.
- **The prize:** not yet. The **AMS** holds the Beal Prize money, and a proof only qualifies after it's published in a respected refereed journal and then widely accepted after a **two-year** wait.
- **The streak:** this follows OpenAI's claimed **4D Poincaré** disproof earlier this month, and a batch of **12** preprints last week claiming proofs of the **abc conjecture** and an extended **Riemann hypothesis**. None of them has been peer reviewed.

```
1993:   beal:   "$1M to whoever proves it"
2026:   openai: git push
ams:    "nice. journal first, then wait 2 years"
```

**Why it matters:** if this holds up, an AI has settled a famous open problem that humans couldn't crack for 30+ years. Even if it doesn't, the pattern is new: AI labs now drop proofs on GitHub with Lean code attached, so mathematicians can check the machine part in days. Checking the human-readable part still takes people, and they're getting a lot of homework.

---

## 2. Anthropic Now Runs 43,000 Agents for 5,300 People

On **Tuesday, December 15**, Anthropic published *"Evidence from scaling agents at Anthropic"*, a look at how it uses Claude inside the company.

- **The headcount:** in **October**, its most-used internal agent platform had about **43,000** agents running at any one time. Anthropic has about **5,300** employees, so that's roughly **eight agents per person**.
- **The growth:** up from about **30,000** agents in **August**.
- **The code:** agents author **more than 90%** of the changes merged into Anthropic's main codebase.
- **Earlier data:** in **October**, Anthropic reported that agents were logging about **six times** as many working hours as its employees by August. The same report said the share of **junior** hires among new technical staff fell from **27%** to **9%**.
- **The caveat:** these are Anthropic's own numbers and can't be checked from outside. An agent isn't an employee, and merged code isn't the same as useful work.

```
humans:  5,300
agents:  43,000
standup: still somehow an hour long
```

**Why it matters:** the company selling AI agents is also their biggest test lab. If nine in ten merged changes are written by agents, the human job is turning into handing out work, reviewing it and deciding what ships. And that junior-hiring number is the part new grads will notice.

---

## 3. Meta's Project Vellum: Cut the Spine, Scan the Pages

**Politico** reported on **Monday, December 14** on newly unsealed filings from the authors' copyright cases against **Meta**. They describe **Project Vellum**, a plan to buy printed books in bulk, cut off their spines and scan the pages to train Meta's AI.

- **The scale:** the internal target was up to **20 million** books. One slide weighed buying **"1M books for $20-80M in 1-2 weeks."**
- **The supersite:** per **404 Media**, one plan called for scanning at least **3 million** books at a "supersite" in **Texas**.
- **The scanner squeeze:** an internal memo warned that Vellum was starting to affect the **global supply of scanners**.
- **The legal logic:** a slide titled *"Why book scanning?"* reportedly cites **Bartz v. Anthropic**: training on books from piracy sites is "not okay", but buying a book, cutting off the spine and scanning the pages is "fine".
- **Where it went:** Politico says Vellum data was used to train Meta's **Muse Spark** models.
- **Meta's answer:** *"Courts have found this practice to be fair use, as we've seen with Anthropic."* Meta didn't say how many books it scanned or whether Vellum is still running. The authors say more evidence, still sealed, shows **Mark Zuckerberg** was involved.

```
piracy:     "not okay"
box cutter: "fine"
the books:  *nervous rustling*
```

**Why it matters:** in **2025**, a judge ruled in **Bartz** that scanning books Anthropic had bought was fair use, while keeping pirated copies was not, and Anthropic settled that case for **$1.5 billion**. Meta read that as a recipe: buying a used copy is the cheapest licence in AI. Whether courts agree for Meta is still open, and readers who love paper books really aren't happy about it.

---

## 4. A Vite Bug Is Stealing Claude Code and Codex Logins

If you build web apps, this one's for you. **CVE-2026-140097** is a critical (**CVSS 9.1**) bug in the **Vite** dev server, and attackers are now using it to go after AI coding tools.

- **Who's exposed:** only dev servers reachable from the network, via **`--host`** or **`server.host`**. Then anyone who can reach it can read files and run code, with no login. Production builds and `vite preview` are fine.
- **Already exploited:** **CISA** added it to its Known Exploited Vulnerabilities list last week.
- **The new backdoor:** security firm **Lupovis** says attackers used three versions of an implant on **December 12**, all within seven hours. It hides at a secret **`/_sw_rpc`** path inside your own dev server and runs whatever JavaScript is sent to it.
- **What it wants:** logins for **Claude Code** (including its macOS Keychain entry), **OpenAI Codex**, **Google Antigravity** and **Gemini CLI**. It can also use passwordless `sudo` or the **Docker socket** to get root and add the attacker's SSH key.
- **How many:** Lupovis found the backdoor on **48** IP addresses across **39** networks in **20** countries.
- **The fix:** update Vite to **6.4.6, 7.3.8, 8.1.7 or 8.3.7** (or the newest 8.2 patch), or **vite-plus 1.5.1**. Updating doesn't remove an implant that's already there.

```bash
npm ls vite        # which version am I on?
# then: drop --host, update, and if it was exposed,
# rotate your Claude Code / Codex / Gemini tokens
```

**Why it matters:** AI coding agent logins are now worth stealing, since they can often read your repos and run commands on your behalf. The dev server you put on the network "just to test on my phone" counts as attack surface now.

---

## 5. NemesIIS Keeps Biting: Trend Micro Breached, 81 Government Servers Hit

**NemesIIS** (**CVE-2026-142748**, CVSS **9.8**), the ASP.NET flaw Microsoft patched on **December 8**, is still claiming victims, and one of them is a security company.

- **Trend Micro:** on **December 15**, it said attackers exploiting NemesIIS stole data from its **partner portal**: names, company names, email addresses, usernames and portal **passwords**. It has reset the affected passwords, says it has seen no unauthorized logins so far, and hasn't said how many customers were affected. It found more than **50,000** assets across its group that the flaw could have affected.
- **81 government servers:** security firm **Infrawatch** says a Chinese-speaking attacker put web shells on **81** US government servers, belonging to **65** organizations, in **under 13 hours** on **December 9-10**. That's **7** federal agencies, **3** federal courts, **10** state agencies and **45** local governments, with full control of **31** servers.
- **The AI part:** Infrawatch says the attacker almost certainly used **ARTEX**, an AI agent framework for penetration testing, or a copy of it. Microsoft says it has seen attackers use ARTEX against NemesIIS too.
- **The caveats:** the count comes from the attacker's own exposed files, not from the victims, and the "Chinese-speaking" label is Infrawatch's own conclusion.
- **Ransomware too:** Sophos and Huntress have seen NemesIIS used to deploy ransomware. Huntress counted at least **3,395** affected servers at about **3,066** organizations as of **December 12**.

**Why it matters:** when a security vendor gets breached through a week-old bug, nobody is immune. Patching NemesIIS today doesn't remove a web shell planted last week, so patch, restart, then hunt for anything left behind.

---

## In Case You Missed It

- **Cloudflare's biggest deal ever:** Cloudflare signed a **seven-year** deal worth more than **$8.6 billion** with an unnamed US AI company: a **$7.9 billion** CPU compute contract plus more than **$750 million** in cloud services. It's the first time Cloudflare has dedicated hardware to a single customer, and it expects to spend about **$2.3 billion** extra on equipment to deliver it. The shares jumped on Tuesday.
- **UK keeps rival AI agents on WhatsApp:** on **December 14**, the same day Meta's WhatsApp ban on general-purpose AI assistants kicked in, the UK's **CMA** imposed interim measures ordering Meta to let rival AI agents keep running on WhatsApp on the terms they had before its investigation opened. Meta says there's no reason for the CMA to step in.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| OpenAI + Beal | Claims a proof of a $1M problem; Lean checks pass, paper unreviewed | show your work |
| Anthropic agents | 43,000 agents for 5,300 staff; 90%+ of merged code | the bots have the majority |
| Meta's Project Vellum | Planned to de-spine and scan up to 20M books for AI | judge a book by its scan |
| Vite CVE-2026-140097 | Exposed dev servers backdoored to steal AI coding logins | localhost is your friend |
| NemesIIS | Trend Micro breached; 81 US government servers hit | patch, restart, hunt |

Update your Vite, and have a great Wednesday. 👋

---

## Sources

- OpenAI on GitHub: [openai/math](https://github.com/openai/math)
- Unite.AI: [OpenAI Releases Model-Generated Proof of Beal's Conjecture](https://www.unite.ai/openai-releases-model-generated-proof-of-beals-conjecture/)
- Clubic: [OpenAI affirme avoir démontré la conjecture de Beal, un problème mathématique à un million de dollars](https://www.clubic.com/actualite-644641-openai-s-attaque-a-la-conjecture-de-beal-une-ia-peut-elle-resoudre-ce-defi-mathematique.html)
- OfficeChai: [OpenAI Solves Beal's Conjecture, The $1 Million Math Prize Problem](https://officechai.com/ai/openai-beals-conjecture/)
- Crypto Briefing: [OpenAI says unreleased AI model proved Beal's conjecture, a math problem open since 1993](https://cryptobriefing.com/openai-ai-model-beals-conjecture-proof/)
- wpnews: [OpenAI's computer proof of the $1 million Beal conjecture passed every check MIT mathematician Andrew Sutherland ran](https://wpnews.pro/news/openais-computer-proof-of-the-1-million-beal-conjecture-passed-every-check-mit)
- Kingy AI: [OpenAI's proof of Beal's conjecture passes independent checks](https://kingy.ai/blog/openai-beal-conjecture-proof/)
- American Mathematical Society: [Beal Prize](https://ams.org/beal-prize)
- Anadolu Agency: [OpenAI publishes 12 AI-generated manuscripts claiming major mathematics advances](https://aa.com.tr/en/artificial-intelligence/openai-publishes-12-ai-generated-manuscripts-claiming-major-mathematics-advances/4158371)
- Anthropic: [Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents)
- OfficeChai: [Anthropic Says It Now Has 43,000 AI Agents And 5,300 Human Employees](https://officechai.com/ai/anthropic-says-it-now-has-43000-ai-agents-and-5300-human-employees/)
- Open Magazine: [Anthropic's AI Agents Outnumber Employees 8:1, Revolutionizing Research and Development](https://openthemagazine.com/business/anthropic-says-ai-agents-now-outnumber-its-employees-by-81)
- The National CIO Review: [Anthropic's AI Agents Log 6 Times More Hours Than Employees](https://nationalcioreview.com/articles-insights/extra-bytes/anthropics-ai-agents-log-6-times-more-hours-than-employees/)
- IBTimes Singapore: [Anthropic's AI Workforce Experiment is Already Squeezing Out Junior Jobs as Agents Work Six Times More Than Staff](https://www.ibtimes.sg/A000Om3)
- The Next Web: [Meta's Project Vellum eyed 1M books in two weeks, Politico reports](https://thenextweb.com/news/meta-project-vellum-book-scanning-politico)
- 404 Media: [This Is How Meta Planned to Buy and Destroy Millions of Books to Train AI](https://404media.co/this-is-how-meta-planned-to-buy-and-destroy-millions-of-books-to-train-ai)
- Slashdot: [Inside Meta's Secretive Book-Scanning Initiative, 'Project Vellum'](https://news.slashdot.org/story/26/12/14/1653214/inside-metas-secretive-book-scanning-initiative-project-vellum)
- eWeek: [Meta Eyed Up to 20 Million Books for AI: Inside Project Vellum](https://www.eweek.com/news/meta-project-vellum-ai-training-books/)
- Book Riot: [Meta is destroying books to train AI](https://bookriot.com/meta-is-destroying-books-to-train-ai/)
- The Hacker News: [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html)
- Help Net Security: [Exploited: Vite dev server vulnerability used to plant backdoors, grab AI and cloud credentials (CVE-2026-140097)](https://www.helpnetsecurity.com/2026/12/15/cve-2026-140097-vite-dev-server-vulnerability-exploited/)
- CSO Online: [Hackers exploit Vite flaw to steal Claude Code, Codex, and Antigravity credentials](https://csoonline.com/article/4260355/hackers-exploit-vite-flaw-to-steal-claude-code-codex-and-antigravity-credentials.html)
- SecurityWeek: [Critical Vite Vulnerability Exploited Before CVE Publication](https://securityweek.com/critical-vite-vulnerability-exploited-before-cve-publication)
- Cyber Security Agency of Singapore: [Active Exploitation of Vulnerability in Vite Development Servers](https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-124/)
- BleepingComputer: [Trend Micro discloses data breach after NemesIIS attacks](https://www.bleepingcomputer.com/news/security/trend-micro-discloses-data-breach-after-nemesiis-attacks/)
- Cyber Security News: [Trend Micro Confirms Data Breach After Microsoft IIS NemesIIS Cyberattack](https://cybersecuritynews.com/trend-micro-data-breach)
- Infrawatch: [ARTEX NemesIIS Campaign Compromised 81 U.S. Government Servers](https://infrawatch.com/blog/artex-us-government-servers-nemesiis)
- SecurityWeek: [US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks](https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/)
- Help Net Security: [NemesIIS attacks escalate to ransomware, AI-driven intrusions at US government servers](https://www.helpnetsecurity.com/2026/12/14/nemesiis-attacks-escalate-to-ransomware/)
- Sophos: [NemesIIS leads to multiple strains of ransomware](https://www.sophos.com/en-us/blog/nemesiis-leads-to-multiple-strains-of-ransomware)
- Cloudflare (SEC filing): [Form 8-K, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm)
- Yahoo Finance: [Cloudflare stock jumps after landing an $8.6B AI deal, its biggest ever](https://finance.yahoo.com/markets/stocks/article/cloudflare-stock-jumps-after-landing-an-86b-ai-deal-its-biggest-ever-154118466.html)
- The Next Web: [Cloudflare signs $8.6B deal to supply CPUs to an unnamed AI company](https://thenextweb.com/news/cloudflare-8-6b-cpu-deal-unnamed-ai-company)
- GOV.UK (CMA): [CMA orders Meta to allow rival AI agents access to WhatsApp](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp)
- The Next Web: [UK orders Meta to keep rival AI agents on WhatsApp during its probe](https://thenextweb.com/news/cma-orders-meta-whatsapp-rival-ai-agents-interim-measures)
