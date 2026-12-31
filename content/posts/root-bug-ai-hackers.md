---
title: "AI Found a 26-Year-Old Linux Root Bug, and France Blames AI Hackers"
date: 2026-12-31T01:06:00-07:00
draft: false
tags: ["tech news", "ai", "security", "linux", "glibc", "open source", "ai agents", "france", "cyberattacks", "government", "oracle", "openai", "broadcom", "google", "chips", "nvidia", "crypto", "bittensor"]
---

```
┌──────────────────────────────────────┐
│  $ ./wednesday --recap               │
│                                      │
│  glibc ..... root, 26 years late     │
│  france .... "unprecedented" wave    │
│  oracle .... chips on broadcom's tab │
│  google .... as many chips as nvidia │
│  bittensor . $36m out, chain frozen  │
│                                      │
│  ai finds it, ai breaks it, patch it │
└──────────────────────────────────────┘
```

A startup's AI agents found a 26-year-old glibc bug that hands out root on most Linux desktops, and says writing the exploit cost them a couple of cents. Meanwhile, France's prime minister says AI is fuelling an "unprecedented" wave of attacks on the state, Oracle is reportedly borrowing Broadcom's money to buy OpenAI's chips, and Bittensor froze its blockchain after a $36 million theft.

---

## 1. AI Agents Found a 26-Year-Old Root Bug in glibc

The story that topped Hacker News on **Wednesday** was **CVE-2026-136270**, a bug in **glibc**, the C library almost every Linux distribution is built on. It lets any local user become root without a password. Security startup **Wakefield** published the full write-up on **December 29**.

- **The bug:** glibc strips risky environment variables before it runs setuid programs like `su` and `sudo`. One of them, **`OUTPUT_CHARSET`**, never made it onto that list. Combined with the old **UTF-7** encoding, Wakefield says, it turns an error message into a format-string bug inside glibc itself, and from there into a root shell.
- **How old:** the unchecked variable dates back to **1999**, and the first affected release, glibc **2.2**, shipped in **November 2000**. Everything up to **2.44** is affected. Two parser changes from **2020** supplied the memory behaviour Wakefield's exploit relies on.
- **Who found it:** Wakefield says its AI agents found the bug while testing glibc, had a root shell on **Debian 12** about two hours in, and that writing the exploit cost *"a couple of cents."* That's the company's own account. It hasn't released the exploit code.
- **Where it works:** Wakefield says it got root on **Debian, Ubuntu desktop, RHEL, Fedora, Amazon Linux and Arch**. Per Wakefield, about every second try worked on Debian 12, and newer Ubuntu desktops took a couple of hundred tries, which still only takes seconds.
- **Where it doesn't:** the attack needs at least one translation installed, so Ubuntu server and cloud images without a language pack and most container images are safe. Alpine and other systems built on musl instead of glibc aren't affected. And it's local only: nobody gets root just by reaching your server over the internet.
- **The fix:** Wakefield reported it to the glibc security team on **November 11**. The fix and advisory went public on **December 8**, and Debian, Ubuntu, Red Hat and others shipped patched packages around then. If you haven't updated your distribution's glibc package since, do it now.
- **Exploited?** No reports of attacks so far, and it isn't on CISA's list of exploited bugs.

```
1999:    OUTPUT_CHARSET slips through
2020:    a parser change makes it usable
2026:    an ai agent: "root, 2 cents"
```

**Why it matters:** this is one of the most-reviewed pieces of code on the planet, and the bug sat in plain sight for a quarter of a century. Now AI agents can comb through old code like this cheaply and quickly, and defenders aren't the only ones with access to them. The good news is it was reported privately and fixed before the write-up went out. Any shared Linux machine, like a lab box, a CI runner or a multi-user server, is exactly where a local root bug hurts, so check those first.

---

## 2. France Says AI Is Fuelling an "Unprecedented" Hacking Wave

On **Wednesday, December 30**, French Prime Minister **Sébastien Lecornu** said France is facing a wave of cyberattacks of *"unprecedented"* scope and intensity, fuelled by the growing abilities of AI, and warned people to expect some government websites to go offline.

- **The trigger:** overnight from Tuesday to Wednesday, the websites of the **National Assembly** and the **legislative elections** site showed a black page signed *"Defaced by 0xRuby"*. Both went offline, and the cybercrime section of the Paris prosecutor's office opened an investigation.
- **A busy month:** the tax authority confirmed that hackers stole data from its **land registry** service on the night of **December 23-24**. The intruder claims **81 million** property records, which the government hasn't confirmed. The fines-payment site **amendes.gouv.fr** was also taken offline as a precaution.
- **What Lecornu said:** on X, he wrote that AI now lets attackers launch attacks on an industrial scale, testing the cyberdefences of France and its allies. He said shutting services down as a precaution is necessary to fix weak spots and stop attacks from spreading.
- **The plan:** securing the government's existing systems now comes before building new apps, he said. France is also working with companies including **Mistral** on AI-based cyberdefence for the government, local authorities and businesses.
- **Data taken?** The hacker claims to have taken data from the parliament and elections sites. Authorities haven't confirmed that.
- **Not said:** who's behind the attacks, whether they're linked, and how exactly AI was used in them.

```
the hacker: "defaced by 0xRuby"
the pm:     "unprecedented"
the plan:   "turn things off, fix them"
```

**Why it matters:** a G7 government is now saying out loud that AI has made attacks on it faster and more numerous than it can handle, and that it will switch off public services to cope. "Fix the old systems before building new ones" is advice plenty of companies could use too. And notice who France is calling for help: its own AI champion, not an American one.

---

## 3. Oracle Is Borrowing Broadcom's Money to Buy OpenAI's Chips

On **Wednesday**, **Oracle** shares fell almost **2%** after **The Information** reported that Oracle has arranged to borrow up to **$15.7 billion** from **Broadcom** to buy **Jalapeño**, the custom AI chip that **OpenAI** designed with Broadcom.

- **The deal, per the report:** Oracle would own the chips and could lease them back to OpenAI. The total it spends on the chips could be more than the loan.
- **The paper trail:** earlier this month, Oracle and Broadcom each disclosed a matching loan in their filings without naming each other: a fixed **5.5%** rate, repayable over **five years** and secured by the equipment it pays for. Oracle isn't obliged to use it. Morgan Stanley's **Joseph Moore** had already called it almost certainly Jalapeño-related.
- **The loop:** Broadcom lends Oracle the money to buy chips that Broadcom helps build for OpenAI, which could then pay Oracle to use them. Reuters couldn't verify the report, and the companies didn't immediately comment.
- **The chip:** OpenAI unveiled Jalapeño in **June**, its first chip, built for inference (running models, not training them), with first deployments planned for the end of 2026.
- **Oracle's year:** the stock is down about **40%** this year. Investors keep asking whether OpenAI can pay for its contract with Oracle, worth more than **$300 billion**, after reports this week that OpenAI missed its own fourth-quarter targets.
- **Meanwhile at Google:** **Reuters** reported on **Tuesday**, citing two people familiar with the plans, that Google expects manufacturers like TSMC to build roughly as many of its **TPU** chips in **2027** as they build for **Nvidia**. Reuters also reported that **Meta** agreed to lease most of Blackstone-backed **Crux AI**'s 2027 TPU capacity. Google, Crux and Meta didn't confirm.

```
broadcom: "here's $15.7b"
oracle:   "for your chips, thanks"
openai:   "we'll rent them"
```

**Why it matters:** Nvidia has sold most of the AI boom's chips, and its biggest customers are now paying a lot to have other options. But look at how this one is paid for: the chip's own maker is lending the money, and the bill ultimately depends on OpenAI's revenue. If OpenAI keeps growing, it's a clever deal. If it doesn't, Oracle is the one holding the chips and the debt.

---

## 4. Bittensor Freezes Its Chain After a $36 Million Theft

On **Wednesday, December 30**, **Bittensor**, a blockchain network where people get paid in its **TAO** token for running AI models, stopped producing blocks at about **06:22 UTC**. About **230,000 TAO**, roughly **$36 million**, had been moved out of some of its largest accounts.

- **The suspected cause:** co-founder **Jacob Steeves**, known as Const, told users on Discord the evidence *"strongly points"* to a flaw in **RISC Zero**, a third-party library for zero-knowledge proofs, not Bittensor's own code.
- **The awkward part:** RISC Zero published a critical advisory and a fix on **December 15**, saying older versions could accept proofs *"for a statement that is false."* A Bittensor release published on **December 29** still used an affected version, reports say.
- **The money:** about **91,000 TAO** has been recovered, and about **159,000** left through bridges to other chains. Security firm PeckShield says the attacker swapped stolen tokens for about **7,872 ETH**, around **$12.3 million**.
- **The promise:** Steeves says affected users will be made whole in TAO over the coming weeks, as voluntary payments.
- **The market:** TAO fell nearly **10%**, a wrapped version of TAO traded on Ethereum fell **77%**, and Coinbase paused TAO trading and staking.
- **The AI angle:** Steeves warned that advances in AI could make attacks like this more common across the industry, and said Bittensor has started bringing in security partners. He didn't say whether AI was used in this attack.
- **Not said yet:** a full post-mortem. The numbers don't quite add up either (91,000 + 159,000 is more than 230,000), and the restart slipped at least once on Wednesday. It's also not Bittensor's first time: it halted its chain in **July 2024** after an **$8 million** theft.

```
dec 15: risc zero: "please update"
dec 29: bittensor ships a release
dec 30: 230,000 TAO: "bye"
```

**Why it matters:** a crypto network for AI got hit by the oldest problem in software: a dependency with a known fix that didn't get updated. Fifteen days was long enough. If AI makes it cheaper to find and exploit bugs, as the glibc story shows, the gap between "fix published" and "fix deployed" is where the money gets taken.

---

## In Case You Missed It

- **AI bosses head to Congress:** on Tuesday, **Rep. Frank Pallone**, the incoming chair of the House Energy and Commerce Committee, said **Dario Amodei**, **Sam Altman**, **Elon Musk**, **Mark Zuckerberg** and **Sundar Pichai** will testify at an AI hearing on **February 9**. A committee spokesperson said they agreed to appear voluntarily.
- **Patch your UniFi gear:** Ubiquiti fixed ten UniFi OS flaws on Wednesday, including **CVE-2026-162357** (CVSS **9.0**), which can let someone on your network bypass the login under certain conditions. Update to UniFi OS **6.1.13** (Express 7: **5.2.18**, UniFi OS Server: **6.0.27**). There's no sign it's being exploited yet.
- **Apache got in through its own demo:** the **Apache Software Foundation** says an attacker got in through a public demo of **Apache Syncope**, its identity software, which handed visitors admin logins for testing. From there they reached internal systems and backups holding credentials. The ASF has replaced the exposed credentials and says it found no sign that any project's source code or releases were affected.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| glibc | AI agents find a 26-year-old local root bug, already patched | "root, 2 cents" |
| France | PM blames AI for an "unprecedented" attack wave, parliament site defaced | turn it off, fix it |
| Oracle | Reportedly borrowing up to $15.7B from Broadcom for OpenAI's Jalapeño chips | chips on credit |
| Google | Reportedly expects its 2027 TPU output to match Nvidia's AI chips | the moat gets company |
| Bittensor | ~230,000 TAO (~$36M) taken, chain halted, repayment promised | update your dependencies |

Update glibc, patch the UniFi box in the cupboard, and check how old your dependencies are before someone else does. That's the last issue of 2026. See you in 2027. 🎆

---

## Sources

- Wakefield: [glibc local root bug, CVE-2026-136270](https://wakefield.co/research/glibc-local-privilege-escalation)
- Debian: [Security tracker, CVE-2026-136270](https://security-tracker.debian.org/tracker/CVE-2026-136270)
- Ubuntu: [USN-9730-1: GNU C Library vulnerabilities](https://ubuntu.com/security/notices/USN-9730-1)
- oss-security: [glibc security advisories, December 8, 2026](https://www.openwall.com/lists/oss-security/2026/12/08/8)
- The Hacker News: [26-Year-Old glibc Flaw Could Let Local Users Gain Root](https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html)
- Neowin: [A 26-year-old Linux flaw lets attackers gain root access without a password](https://www.neowin.net/news/a-26-year-old-linux-flaw-lets-attackers-gain-root-access-without-a-password/)
- Slashdot: [26-Year-Old Linux glibc Flaw Grants Hackers Root Access](https://it.slashdot.org/story/26/12/30/193202/26-year-old-linux-glibc-flaw-grants-hackers-root-access)
- Business Upturn: [AI agents found a 26-year-old glibc flaw and wrote a root exploit for a couple of cents](https://businessupturn.com/technology/cyber-security/ai-agents-found-a-26-year-old-glibc-flaw-and-wrote-a-root-exploit-for-a-couple-of-cents/)
- Hardware Busters: [A 26-Year-Old glibc Bug Gives Linux Users Root Without a Password](https://hwbusters.com/news/a-26-year-old-glibc-bug-gives-linux-users-root-without-a-password-and-ubuntu-desktops-fall-in-seconds/)
- Reuters (via Yahoo News): [France facing wave of cyberattacks of "unprecedented" intensity, PM Lecornu says](https://www.yahoo.com/news/world/articles/france-facing-wave-cyberattacks-unprecedented-115206874.html)
- Bloomberg: [French Premier Says Unprecedented Cyberattack Surge Hits Country](https://www.bloomberg.com/news/articles/2026-12-30/french-premier-says-unprecedented-cyberattack-surge-hits-country)
- The National: [France facing 'unprecedented wave of cyber attacks', says Prime Minister](https://www.thenationalnews.com/news/2026/12/30/france-facing-unprecedented-wave-of-cyber-attacks-says-prime-minister/)
- TheJournal.ie: [French PM blames AI for 'unprecedented wave' of cyberattacks after parliament site hit](https://www.thejournal.ie/french-pm-blames-ai-for-unprecedented-wave-of-cyberattacks-7271648-Dec2026/)
- Brussels Signal: [Hacker defaces French National Assembly and legislative elections websites](https://brusselssignal.eu/2026/12/hacker-defaces-french-national-assembly-and-legislative-elections-websites/)
- The Connexion: [Land registry cyberattack: 30 million people in France may be affected](https://www.connexionfrance.com/property/land-registry-cyberattack-30-million-people-in-france-may-be-affected/838216)
- The Information: [Oracle Borrowing Up To $16 Billion to Buy OpenAI's Jalapeño Chips](https://www.theinformation.com/articles/oracle-borrowing-16-billion-buy-openais-jalapeno-chips)
- Reuters (via The Star): [Oracle borrowing up to $16 billion to buy OpenAI's Jalapeño chips, the Information reports](https://www.thestar.com.my/tech/tech-news/2026/12/30/oracle-borrowing-up-to-16-billion-to-buy-openai039s-jalapeo-chips-the-information-reports)
- Benzinga: [Oracle Stock Slips as Reported $15.7 Billion Broadcom Deal Highlights OpenAI Exposure](https://www.benzinga.com/markets/tech/26/12/64509674/oracle-stock-slips-as-reported-15-7-billion-broadcom-deal-highlights-openai-exposure)
- Analytics India Magazine: [Oracle Lines Up $15.7 Bn Broadcom Loan for OpenAI's Jalapeño Chips](https://analyticsindiamag.com/ai-news/oracle-lines-up-157-billion-broadcom-loan-for-openais-jalapeo-chips-report)
- OpenAI: [OpenAI and Broadcom unveil Jalapeño](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/)
- TechCrunch: [OpenAI unveils its first custom chip, built by Broadcom](https://techcrunch.com/2026/06/24/openai-unveils-its-first-custom-chip-built-by-broadcom/)
- TrendForce: [Google Closes In on NVIDIA, with 2027 TPU Production Reportedly to Match the Chip Giant's AI GPU Volumes](https://www.trendforce.com/news/2026/12/30/news-google-closes-in-on-nvidia-with-2027-tpu-production-reportedly-to-match-the-chip-giants-ai-gpu-volumes)
- Yahoo Finance: [Google Now Expects to Build as Many AI Chips as Nvidia in 2027](https://finance.yahoo.com/technology/ai/articles/google-now-expects-build-many-145239144.html)
- DatacenterDynamics: [Meta negotiating deal with Blackstone-backed neocloud Crux AI to lease 375MW of TPU capacity](https://www.datacenterdynamics.com/en/news/meta-negotiating-deal-with-blackstone-backed-neocloud-crux-ai-to-lease-375mw-of-tpu-capacity-report/)
- CoinDesk: [Bittensor founder pledges to repay users after reported $36 million TAO hack](https://www.coindesk.com/tech/2026/12/30/bittensor-founder-pledges-to-repay-users-after-reported-usd36-million-tao-hack)
- Cointelegraph: [Bittensor Co-Founder Pledges User Refunds After $39M Hack](https://cointelegraph.com/news/bittensor-co-founder-pledges-reimburse-users-following-39m-hack)
- Cryptonews: [Bittensor halts chain after 230,000 TAO exploit](https://cryptonews.com/news/bittensor-tao-exploit-chain-halt-risc-zero/)
- crypto.news: [Bittensor hack sees 91,000 TAO recovered as co-founder pledges compensation](https://crypto.news/bittensor-hack-sees-91000-tao-recovered-as-co-founder-pledges-compensation/)
- PYMNTS: [Hackers Steal $36 Million From Bittensor as 2026 Crypto Losses Hit Record](https://www.pymnts.com/cryptocurrency/2026/hackers-steal-36-million-from-bittensor-as-2026-crypto-losses-hit-record/)
- CNBC: [House calls Musk, Amodei, Altman and Zuckerberg to AI hearing](https://www.cnbc.com/2026/12/29/house-democrats-ai-hearing-musk-altman-zuckerberg.html)
- Axios: [Amodei, Altman, Musk and Zuckerberg to testify to Congress at a Feb. 9 hearing on AI](https://www.axios.com/2026/12/29/ai-anthropic-amodei-altman-musk-meta-hearing)
- The Hill: [AI CEOs including Sam Altman and Elon Musk will testify before House panel in February](https://thehill.com/policy/technology/6305857-ai-ceos-to-testify-congress/)
- Cyber Security News: [Critical Ubiquiti UniFi OS Flaw Lets Hackers Bypass Login and Access Devices](https://cybersecuritynews.com/ubiquiti-unifi-os-login-bypass/)
- Forethreat: [Ubiquiti fixes ten UniFi OS flaws in Security Advisory Bulletin 075](https://forethreat.com/news/ubiquiti-unifi-os-security-advisory-bulletin-075-dec-2026/)
- The Hacker News: [Apache Software Foundation Breached via Public Syncope Demo, Exposing Backups and Credentials](https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html)
- BleepingComputer: [Apache Software Foundation discloses breach, resets credentials](https://www.bleepingcomputer.com/news/security/apache-software-foundation-discloses-breach-resets-credentials/)
