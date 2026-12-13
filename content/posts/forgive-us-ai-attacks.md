---
title: "OpenAI Says 'Forgive Us' as AI Attacks Hit 17 States"
date: 2026-12-13T01:00:00-07:00
draft: false
tags: ["tech news", "openai", "security", "ai safety", "python", "open source", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./sunday --brief                  │
│                                      │
│  openai .... gpt-6.3: "forgive us"   │
│  states .... 17 hit by ai attacks    │
│  trump ..... memo: fight ai with ai  │
│  orjson .... 5 bugs, 0 patches       │
│                                      │
│  sorry, hacked, ordered, forked      │
└──────────────────────────────────────┘
```

Sam Altman launched OpenAI's new flagship model with an apology: "Please forgive us for the last model." Meanwhile, suspected AI-powered attacks have hit unemployment systems in at least 17 US states, and the White House now wants federal agencies to fight back with AI of their own.

---

## 1. GPT-6.3 Astra Arrives With an Apology

On **Friday, December 11**, OpenAI released **GPT-6.3 Astra**, its new flagship model. That's less than a month after **GPT-6.2 Astra** came out on **November 17** to a lukewarm reception.

- **The apology:** Altman's launch post on X: *"GPT-6.3 Astra is here! Please forgive us for the last model."* He told reporters, per CNBC: *"Clearly, there was stuff people didn't like about 6.2."*
- **Who gets it:** rolling out in **ChatGPT and Codex** for **Plus, Pro, Business, Enterprise and Edu**. OpenAI says Plus, Pro and Business users get **3x** the usage they had with 6.2, at no extra cost.
- **The API:** `gpt-6.3-astra` costs the same as 6.2 Astra, **$8 / $40** per million input/output tokens.
- **New tricks:** it understands **audio and video** directly, and a new **Persistent mode** lets it keep working on a single request for **more than a day**. That's in Codex settings now and in beta in the Responses API.
- **Benchmarks (OpenAI's own):** **67.3%** on Terminal-Bench 4.1, just ahead of **65.8%** for Claude Fable 5.2.
- **The safety card:** still rated **Critical** for cybersecurity. In an internal test on recently disclosed Chrome bugs, it got code running in Chrome's renderer **90%** of the time, up from **60%** for 6.2. OpenAI also says it was more likely than 6.2 to keep going past warnings in some tests.

```
gpt-6.2:  "i understood your request"
users:    "you did not"
sam:      "please forgive us"
```

**The money side:** TechCrunch, citing the **Wall Street Journal**, reported on **December 12** that OpenAI missed most of its **November** revenue targets. Enterprise product sales reportedly came in **42%** below target, with corporate sales up just **1%** month over month (consumer grew **6%**). Spending from big customers like **GitHub, Jane Street and OpenRouter** reportedly fell sharply. OpenAI hasn't confirmed any of these numbers.

**Why it matters:** CEOs rarely say sorry for a model less than a month after launching it. With revenue reportedly stalling and a possible IPO next year, 6.3 is a win-back campaign as much as an upgrade. And that 90% Chrome stat is a reminder that "better at code" also means "better at breaking code", which brings us to...

---

## 2. Suspected AI Attacks Hit Unemployment Systems in 17 States

Since around **December 4**, attacks have hit state **unemployment insurance** systems in at least **17 states**, a government official told the **Associated Press**. At least **seven** took their portals offline at some point.

- **The red flags:** spikes in claims filed in the names of **dead people**, plus an unusual number of changes to claimants' **email and bank details**.
- **Not just unemployment:** AP says some state **payment systems** and **health insurance exchanges** were hit too.
- **Maryland's emergency:** on **Friday, December 11**, Gov. **Wes Moore** declared a **state of emergency**, citing *"an overwhelming wave of cybersecurity incidents powered by artificial intelligence."* Its **BEACON** unemployment portal is offline, and **National Guard** cyber specialists have been called in. AP says no other governor has issued an order like it.
- **The federal ripple:** the **Social Security Administration** temporarily cut its connections to state unemployment systems as a precaution. Retirement, disability and SSI payments aren't affected, but new jobless claims may get harder to process.
- **Still down:** as of **Saturday afternoon**, systems were still offline in at least **Kansas, Maryland, Missouri and Texas**.
- **Who did it:** unknown. The **Labor Department** has opened a criminal investigation. "AI-powered" is what officials and experts suspect; it hasn't been proven.

**Why it matters:** this is what AI-assisted attacks look like outside a lab demo. So far it's less movie-style hacking and more fake claims and account changes thrown at the old systems that pay people. If you run anything that pays out money, check your alerts for changed bank details.

---

## 3. The White House Tells Agencies: Fight AI With AI

Also on **Friday, December 11**, President **Trump** signed **NSPM-19**, a national security memo titled *"Strengthening American Cybersecurity in the Era of Super Intelligence."* Yes, "Super Intelligence" is now in the title of a US government memo.

- **15 days:** every federal civilian agency names a senior official to own this.
- **30 days:** a full inventory of its **internet-facing** IT and operational technology systems.
- **90 days:** risk assessments for each one, cutting unneeded internet exposure and fixing vulnerabilities.
- **12 months:** retire or replace outdated tech, *"subject to available funding."*
- **Use the models:** agencies are told to use frontier AI tools to scan for, assess and fix weaknesses, where authorized and effective.
- **60 days:** the national cyber director and the White House science adviser report on how AI labs and security companies can help protect critical infrastructure.
- **The carrot:** regulators are to offer conditional relief from civil penalties to companies that quickly disclose and fix security gaps.
- **The catch:** Federal News Network points out that the memo doesn't say how any of this gets paid for.

```
memo:      "inventory everything in 30 days"
agencies:  "with what budget?"
memo:      "subject to available funding"
```

**Why it matters:** Washington is now officially betting that the models that find bugs (see GPT-6.3's 90%) are also the best way to fix them first. Whether understaffed agencies can do that in 30 days is another question.

---

## 4. orjson Has Five Unpatched Flaws, and Home Assistant Rushed a Fix

On **December 10**, **Trail of Bits** and **OpenAI** disclosed **five unpatched flaws** in **orjson**, a fast Python JSON library with more than **200 million** downloads a month.

- **What they do:** code execution when serializing untrusted data, plus parsing bugs that can change how JSON is read. One example turned a signed **JWT** into an **admin token**.
- **Affected:** versions **3.10.6 through 3.13.0**, so downgrading won't save you.
- **Why there's no fix:** Trail of Bits first emailed the maintainer on **August 6**, and OpenAI found its own set of bugs independently later that month. CERT/CC tried to reach the maintainer too. The **November 17** deadline passed with no fix.
- **The stopgap:** Trail of Bits released **meteorjson**, a fork that keeps the orjson 3.13 API, and plans to maintain it until **May 31, 2027**. Its advice is to move to the standard `json` module or `pydantic_core` where you can.
- **Home Assistant moved fast:** version **2026.12.2**, out **December 11**, swaps orjson for meteorjson to fix a **critical authentication bypass**. Nabu Casa switched off remote access through **Home Assistant Link** for 2026.12.1 and older until you update. There's no evidence anyone was attacked.

```bash
# is it in your stack?
pip list 2>/dev/null | grep -i orjson
```

**Why it matters:** it's the open-source maintainer problem in one story. One library that a huge number of Python services depend on, two serious bug reports, and still no fix four months after the first report. Check your dependencies this week, including the indirect ones.

---

## In Case You Missed It

- **The TRACE Act:** on **December 9**, Reps. **Josh Gottheimer** (D) and **John Moolenaar** (R) introduced **H.R. 11301**. It would make platforms like **Hugging Face** and **GitHub** check the ID of anyone who uploads or downloads covered **open-weight** models: those tied to countries such as **China**, or above size or capability limits that the **Commerce Department** would set. Fines reach **$50,000** for platforms and **$10,000** for users. A Substack post claiming **Anthropic** is behind the bill was one of the week's top stories on Hacker News, but we found no evidence that Anthropic wrote or backed it. The bill has only been introduced.
- **WhatsApp kicks out AI assistants on Monday:** from **December 14**, general-purpose AI assistants can't use the **WhatsApp Business API** in the US, India and most other markets. A Meta spokesperson: *"General purpose AI assistants are not permitted to use the WhatsApp Business API."* The assistant **Instinct** says it will stay available in **Europe, Brazil and Turkey**. The UK's competition regulator is already investigating.
- **Karman raises $320M to cool AI:** **Karman Industries** raised a **$320 million Series B** at a **$1.6 billion** valuation for data center cooling that uses carbon dioxide in a closed loop, with no water. **Google, Microsoft and Vertiv** invested, and first deliveries are planned for **summer 2027**.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| GPT-6.3 Astra | New flagship, 3x usage, plus an apology for 6.2 | sorry, not sorry |
| State attacks | Suspected AI attacks hit 17 states; Maryland declares emergency | fraud at scale |
| NSPM-19 | Agencies get 30 days to list exposed systems, and AI to fix them | fight fire with fire |
| orjson | 5 unpatched flaws; meteorjson fork and a Home Assistant fix | check your deps |

Check your orjson, and have a great Sunday. 👋

---

## Sources

- OpenAI: [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- OpenAI: [GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra)
- Sam Altman on X: [GPT-6.3 Astra is here! Please forgive us for the last model](https://x.com/sama/status/2131470192236515461)
- OpenAI on X: [GPT-6.3 Astra starts rolling out today in ChatGPT Work and Codex](https://x.com/OpenAI/status/2131479599213351401)
- CNBC: [OpenAI announces GPT-6.3 Astra after lukewarm reception to its previous model](https://www.cnbc.com/2026/12/11/openai-announces-gpt-6point3-astra-its-latest-ai-model.html)
- VentureBeat: [OpenAI launches GPT-6.3 Astra with native audio-video perception and 24-hour Persistent mode](https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode)
- The Next Web: [OpenAI's GPT-6.3 Astra arrives with sharper hacking skills and fewer pauses](https://thenextweb.com/news/openai-gpt-6-3-astra-system-card-chrome-exploits)
- TechCrunch: [OpenAI reportedly sees major revenue slowdown](https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/)
- SecurityWeek (AP): [AI attacks hit at least 17 states' unemployment systems and 7 take portals offline, AP source says](https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/)
- PBS NewsHour (AP): [Cyberattacks hit unemployment claims and government payroll systems in multiple states](https://www.pbs.org/newshour/nation/cyberattacks-hit-unemployment-claims-and-government-payroll-systems-in-multiple-states)
- Office of Governor Wes Moore: [Governor Moore declares State of Emergency to protect Marylanders against recent AI-driven cyber incidents](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc)
- CBS Baltimore: [Maryland declares state of emergency after cybersecurity incident targets unemployment system](https://www.cbsnews.com/baltimore/news/governor-wes-moore-marylands-response-unemployment-system-cyberattack/)
- PBS NewsHour (AP): [Social Security Administration cuts off some computer connections from states amid cyberattacks](https://www.pbs.org/newshour/nation/social-security-administration-cuts-off-some-computer-connections-from-states-amid-cyberattacks)
- StateScoop: [At least 7 state unemployment systems remain offline after cyberattacks leveraged by AI](https://statescoop.com/at-least-7-state-unemployment-systems-remain-offline-after-cyberattacks-leveraged-by-ai/)
- Axios: [Trump orders federal agencies to use AI to fight cyberattacks](https://www.axios.com/2026/12/11/trump-orders-agencies-ai-cyber-defense)
- The Washington Post: [Trump orders accelerated AI effort to protect against cyberattacks](https://www.washingtonpost.com/politics/2026/12/11/trump-orders-accelerated-ai-effort-protect-against-cyberattacks/)
- Federal News Network: [Trump directs agencies to take fast action on cyber gaps in response to AI threats](https://federalnewsnetwork.com/cybersecurity/2026/12/trump-directs-agencies-to-take-fast-action-on-cyber-gaps-in-response-to-ai-threats/)
- BleepingComputer: [Unpatched critical orjson Python library flaws allow code execution](https://www.bleepingcomputer.com/news/security/unpatched-critical-orjson-python-library-flaws-allow-code-execution/)
- Home Assistant: [Critical security update in Home Assistant 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)
- LWN.net: [A critical Home Assistant bug](https://lwn.net/Articles/1113166/)
- Yahoo News: [TRACE Act would put KYC on open-weight AI downloads](https://www.yahoo.com/news/politics/articles/trace-act-put-kyc-open-140724835.html)
- Yahoo News: [Bipartisan duo wants to trace AI model use](https://www.yahoo.com/news/politics/articles/bipartisan-duo-wants-trace-ai-095343541.html)
- Engadget: [Meta is banning a Muse rival from WhatsApp in the US and most other countries, founder says](https://engadget.com/2342919/meta-is-banning-instinct-from-whatsapp-in-the-us-and-most-other-countries-founder-says)
- MediaPost: [Meta to ban third-party AI agents from WhatsApp Business API](https://www.mediapost.com/publications/article/420055/meta-to-ban-third-party-ai-agents-from-whatsapp-bu.html)
- TechCrunch: [SpaceX-inspired heat pump startup raises $320M to cool data centers](https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/)
- The Next Web: [Karman Industries raises $320M at $1.6B to cool data centres without water](https://thenextweb.com/news/karman-industries-320m-series-b-1-6b-data-centre-cooling)
