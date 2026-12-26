---
title: "A Christmas Heist at Coinbase, a Year-Old Backdoor in Linux"
date: 2026-12-26T01:03:00-07:00
draft: false
tags: ["tech news", "security", "coinbase", "crypto", "linux", "supply chain", "debian", "ubuntu", "papercut", "zero-day", "meta", "ai", "copyright", "ruby", "open source"]
---

```
┌──────────────────────────────────────┐
│  $ ./boxing-day --brief              │
│                                      │
│  coinbase .. robbed on christmas     │
│  anacron ... backdoored for a year   │
│  papercut .. zero-days, no patch yet │
│  meta ...... "disintermediating"     │
│  ruby ...... 4.1, right on time      │
│                                      │
│  the grinch has root access          │
└──────────────────────────────────────┘
```

Attackers used a bug in Coinbase's deposit system to take company cash on Christmas morning: Coinbase calls it "a small amount", while on-chain trackers counted $80 million or more heading out the door. Meanwhile, a Google researcher found a backdoor that had hidden in a Linux system tool for a year, PaperCut's print servers are under attack with no patch until Monday, a lawsuit quotes Meta staff saying "we are disintermediating websites", and Ruby 4.1 landed right on schedule.

---

## 1. Coinbase Gets Robbed on Christmas Morning

On the morning of **Friday, December 25**, **Coinbase** spotted someone draining its own money through a bug. 🎅

- **What Coinbase says:** its chief security officer, **Jeff Lunglhofer**, wrote on X that it had detected *"a deposit processing bug that was exploited to take a small amount of our corporate cash."*
- **The official line:** *"The bug has been patched, and we are pursuing the individuals responsible and working to recover the funds."* Coinbase says nobody got into its systems or customer accounts, and that customer funds aren't affected.
- **What the trackers say:** on-chain analyst **MLM** flagged about **$80 million** in withdrawals over several hours, mostly **USDC**, plus some **cbBTC** (Coinbase's wrapped bitcoin). **Lookonchain** put it at about **$85.6 million**, spread across roughly **40 wallets**.
- **The gap:** Coinbase hasn't confirmed those numbers, said how much it lost, or confirmed that all of those withdrawals came from the bug.
- **The getaway:** much of the USDC was reportedly swapped into **ETH** and **DAI**. USDC's issuer, Circle, can freeze its tokens. ETH can't be frozen that way.
- **Still unknown:** how the bug worked and how long it had been there.

```
coinbase: "a small amount"
trackers: "about $85.6 million"
grinch:   "merry christmas"
```

**Why it matters:** this wasn't stolen keys or a phished employee, it was a bug in the plumbing that decides when money has arrived. Coinbase hasn't said how this one worked, but that's the worry with deposit bugs: if the system credits money that never really came in, it can be withdrawn as real money. Coinbase says customers and its operations aren't affected. But "a small amount" that trackers put above $80 million will get a lot of attention, and so will how the bug got there.

---

## 2. A Backdoor Hid in Linux's anacron for a Year

On **Thursday, December 24**, a **Google** security researcher told the **oss-security** mailing list that an audit of Debian packages had turned up a backdoor in **anacron**. It's the small tool that runs your daily and weekly jobs on machines that aren't always on, like laptops, and it runs as **root**.

- **What it does:** it lets an attacker run a **4 KB** payload as root, as long as the payload matches one specific **SHA-256** hash. Nobody outside knows what that payload is.
- **How long:** the code went in upstream in **December 2025** and affects anacron **2.3-46 through 2.3-53**.
- **How it hid:** according to write-ups of the code, the hash was tucked into what looked like sample output in an error message, and other changes kept the backdoor's job out of anacron's logs.
- **Who shipped it:** Debian testing and unstable, Kali Linux, and **Ubuntu 26.10**, where it's installed by default on desktops. **Debian 13** stable and **Ubuntu 26.04 LTS** aren't affected.
- **How bad:** it's **CVE-2026-159651**, rated **7.0**. An attacker needs local access first (for example, to drop a file in `/tmp`), so it's a way to become root, not a way in from the internet.
- **Exploited?** No known attacks yet, per Tenable, which also points out that this doesn't prove nobody used it.
- **The fix:** Debian reverted the code in **2.3-53.1**. Ubuntu lists **2.3-50ubuntu1.1** as the fixed package for 26.10. Check yours with `apt-cache policy anacron`.

```
anacron:  "i just run your daily jobs"
hash:     "and one extra, as root"
debian:   "reverted"
```

**Why it matters:** this is the xz scare again. The xz backdoor was caught in 2024 before it reached most stable releases. This one sat in a small, boring package for about a year and shipped by default in an Ubuntu release. Attackers go after the tools nobody's watching, and anacron is about as unwatched as it gets.

---

## 3. Hackers Don't Take Christmas Off

On **Christmas Eve**, **PaperCut**, whose print management software runs in many schools and offices, warned that attackers are already using flaws it hasn't patched yet.

- **The attacks:** targeted attacks on **PaperCut NG** and **MF** servers that are reachable from the internet. PaperCut says they use **AI-assisted**, multi-step exploit chains.
- **The fix:** versions **26.0.8** and **25.0.15**, due **Monday, December 28** at **23:00 UTC** (3 p.m. Pacific). PaperCut says it isn't feasible to bring the fix to version 24 or earlier, so those servers need an upgrade.
- **Until then:** block inbound internet access to these servers (use a VPN for remote access) and check for signs of compromise.
- **The timing:** PaperCut thinks it's no accident: it says the attack was likely timed for the holidays, when fewer people are on shift.
- **Not affected:** PaperCut Hive, Pocket, Mobility Print and Print Deploy.
- **Still to come:** no CVE numbers or technical details yet. Those come with the fix.
- **Track record:** CISA already lists earlier PaperCut NG/MF flaws as exploited, and in 2023 ransomware gangs used one to break into schools and businesses.

It wasn't the only one. In **New Zealand**, the supermarket group **Foodstuffs** took the **New World** and **PAK'nSAVE** websites offline after spotting malicious activity on Christmas Eve (the stores stayed open). On **Christmas Day**, the rescue charity **Coastguard** said someone got into its database through a third-party email platform it uses. It says no full credit card numbers were taken, its websites are offline, and rescues aren't affected. No link between the two has been confirmed.

```
you:      out of office 🎄
attacker: out of patience
papercut: "patch monday"
```

**Why it matters:** attackers plan around holidays because defenders are away. If you run a PaperCut server that's reachable from the internet, today is the day to take it off the internet, not Monday.

---

## 4. Meta's Staff: "We Are Disintermediating Websites"

On **December 23**, **Entrepreneur Media** filed a motion asking a federal court in **Northern California** to rule, ahead of trial, that **Meta** infringed its copyrights by training **Llama** on its work. The unredacted parts made the rounds over Christmas.

- **The claim:** Meta trained Llama on **597** of Entrepreneur's works, and used about **715,000** pages from its websites to train **Llama 4**.
- **The quotes:** per the filing, Meta employees wrote *"we're benefitting from their content without sharing the benefits($$),"* *"we are disintermediating websites,"* and *"[w]e drive traffic away from publishers' links."*
- **The citation test:** in one internal Meta test, only **0.24%** of Meta AI's answers included any outside citation. The filing doesn't give a date or sample size.
- **The money:** Meta's licensing lead testified to *"somewhere north of $100 million in an annual run rate on news deals,"* per the filing. One October 2024 deal with an unnamed publisher paid **$11.2 million** a year for real-time AI use, plus **$4.39 million** a year for the right to train on its archive, an option Meta took up.
- **Meta's side:** it denies infringement and argues its use is **fair use**.
- **The caveat:** Entrepreneur picked these quotes, and the court hasn't ruled. A hearing is set for **February 25, 2027**.

```
publishers: "ai answers steal our clicks"
meta staff: "yeah, we know"
meta legal: "fair use"
```

**Why it matters:** publishers have said for years that AI answers eat their traffic, and now there are internal quotes to point to. The $100 million figure cuts both ways: it shows Meta does pay for some content, and that's exactly the kind of licensing market publishers point to when they argue against fair use.

---

## 5. Ruby 4.1 Arrives on Christmas, as Always

Every year, Ruby ships a new version on **December 25**. This year it's **Ruby 4.1.0**.

- **ZJIT is ready:** Ruby's newer JIT compiler is now production-ready. In the team's numbers, it beat **YJIT** on **30 of 49** benchmarks (leaving out microbenchmarks), but was about **3% slower** on average on the 16 closest to real apps. The advice: try both, keep whichever is faster for you.
- **Less memory:** on the **railsbench** Rails benchmark, Ruby 4.1 uses **96 MB**, **16%** less than Ruby 4.0 and less than any version since Ruby 3.2.
- **Faster Ractors:** each Ractor now has its own garbage collector, and with 16 workers on a JSON-parsing benchmark they're **8.6x** faster than in Ruby 4.0. The warning that Ractors are experimental is gone, though the docs still call them that.
- **Windows:** YJIT now works in Windows builds made with Microsoft's compiler, with official **x64** and **arm64** packages.
- **Post-quantum crypto:** support now reaches the standard libraries.
- **Heads-up:** `ruby2_keywords` is deprecated and will be removed in **Ruby 4.4**.

```
santa:  "what do rubyists want?"
elves:  "less memory"
ruby:   "16% less. merry christmas"
```

**Why it matters:** Ruby's newer JIT just reached production. A Rails app that uses less memory with the same code is cheaper to run, and that's the kind of upgrade people actually do.

---

## In Case You Missed It

- **Roblox pays Texas $75 million:** Texas Attorney General **Ken Paxton** announced a **$75 million** settlement with **Roblox** over child safety on **Wednesday**, paid in five **$15 million** instalments. Roblox must add stronger age checks, limit chats between adults and children, and submit to independent audits. If it settles with another big state for more per child before the end of **2028**, it owes Texas the difference. Roblox denies wrongdoing. This comes days after the FTC sued it.
- **New York tightens the screws on data centers:** this week Governor **Kathy Hochul** signed a law that extends the state's pause on the biggest new data centers, ends state sales-tax breaks for data centers of **20 MW** or more, and requires them to get at least **70%** of their power from renewables by **2040**.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Coinbase | Deposit bug exploited on Christmas morning; trackers count $80M+ | "a small amount" |
| anacron | Year-old root backdoor found; shipped in Ubuntu 26.10 | xz, the sequel |
| PaperCut | Exploited zero-days, fix due Monday; NZ sites hit too | patch monday |
| Meta | Filing quotes staff: "we are disintermediating websites" | yeah, we know |
| Ruby 4.1 | ZJIT production-ready, 16% less memory | right on time |

Happy Boxing Day. Check your anacron version, and take that print server off the internet. 🎄

---

## Sources

- CoinDesk: [Coinbase exploited for $80 million](https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million)
- Cointelegraph: [Coinbase Confirms Exploit Amid $80M Withdrawal Reports](https://cointelegraph.com/news/coinbase-christmas-day-exploit-user-funds-safe)
- Yahoo Finance: [Coinbase confirms exploit](https://finance.yahoo.com/markets/crypto/articles/coinbase-confirms-exploit-173839114.html)
- crypto.news: [Coinbase confirms corporate funds stolen amid reports of $80M in crypto withdrawals](https://crypto.news/coinbase-confirms-corporate-funds-theft/)
- Cryptopolitan: [Coinbase deposit bug drains corporate cash, with theft estimated at $85.6M](https://www.cryptopolitan.com/coinbase-deposit-bug-drains-corporate-cash-with-theft-estimated-at-85-6m/)
- GBHackers: [Coinbase Confirms Christmas Day Exploit, Estimated $85.6 Million Stolen](https://gbhackers.com/coinbase-confirms-christmas-day-exploit)
- oss-security: [backdoor in upstream anacron since Dec 2025](https://www.openwall.com/lists/oss-security/2026/12/24/20)
- Tenable: [CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor](https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor)
- Tenable: [CVE-2026-159651](https://www.tenable.com/cve/CVE-2026-159651)
- The Next Web: [Google finds anacron backdoor that shipped with Ubuntu 26.10](https://thenextweb.com/news/ubuntu-anacron-backdoor-google-debian-linux)
- Cybersecurity News: [Google Uncovers Year-Old Backdoor in Debian's Anacron That Executes Hidden Payloads as Root](https://cybersecuritynews.com/debian-anacron-backdoor/)
- RuntimeWire: [Debian ships Anacron backdoor fix for Sid](https://runtimewire.com/article/debian-ships-anacron-backdoor-fix-for-sid)
- Tenable: [Frequently asked questions about PaperCut NG/MF zero-day vulnerabilities](https://www.tenable.com/blog/frequently-asked-questions-about-papercut-ngmf-zero-day-vulnerabilities)
- Field Effect: [Active exploitation of zero-day vulnerabilities in NG/MF servers](https://fieldeffect.com/blog/active-exploitation-of-zero-day-vulnerabilities-in-ngmf-servers)
- 1News: [New World, Pak'nSave websites down over attempted cyber-breach](https://www.1news.co.nz/2026/12/25/new-world-paknsave-websites-down-after-malicious-activities-detected/)
- 1News: [Coastguard hit by Christmas Day cyber-attack](https://www.1news.co.nz/2026/12/25/coastguard-hit-by-christmas-day-cyber-attack/)
- Newstalk ZB: [Pak'nSave, New World, Coastguard NZ websites down after Xmas cyber attacks](https://www.newstalkzb.co.nz/news/national/pak-nsave-new-world-coastguard-nz-websites-down-after-xmas-cyber-attacks-kiwisaver-accounts-also-accessed/)
- AOL (Business Insider): [Meta is spending 'somewhere north of $100 million' a year to license news content for AI, court filing says](https://www.aol.com/articles/meta-spending-somewhere-north-100-112320000.html)
- Rolling Out: [Court filing reveals how much Meta pays publishers for training data](https://rollingout.com/2026/12/25/court-filing-reveals-meta-pays/)
- MLQ: [Unredacted filing shows Meta staff warned AI answers 'drive traffic away from publishers'](https://mlq.ai/news/unredacted-filing-shows-meta-staff-warned-ai-answers-drive-traffic-away-from-publishers/)
- Forklog: [Meta Staff Warned of AI Impact on Publisher Traffic](https://forklog.com/en/meta-staff-warned-of-ai-impact-on-publisher-traffic/)
- Ruby: [Ruby 4.1.0 Released](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/)
- LWN: [Ruby 4.1 released](https://lwn.net/Articles/1116502/)
- Ruby docs: [NEWS for Ruby 4.1.0](https://docs.ruby-lang.org/en/master/NEWS_md.html)
- Texas Attorney General: [Attorney General Paxton Secures $75 Million Settlement with Roblox](https://www.texasattorneygeneral.gov/news/releases/attorney-general-paxton-secures-75-million-settlement-roblox-protect-children-online-exploitation)
- TechCrunch: [Roblox to pay $75M to settle Texas child safety lawsuit](https://techcrunch.com/2026/12/24/roblox-to-pay-75m-to-settle-texas-child-safety-lawsuit/)
- The Washington Times: [New York enacts data center law requiring renewable power](https://www.washingtontimes.com/news/2026/dec/24/new-york-enacts-data-center-law-requiring-renewable-power-community/)
- Spectrum News: [Hochul signs new data center protections into law in New York](https://spectrumlocalnews.com/nys/central-ny/news/2026/12/24/hochul-signs-new-data-center-protections-into-law-in-new-york)
- ABC7 New York: [NY Gov. Hochul signs new data center protections into law](https://abc7ny.com/story/ny-gov-hochul-signs-new-data-center-protections-law/20193163/)
