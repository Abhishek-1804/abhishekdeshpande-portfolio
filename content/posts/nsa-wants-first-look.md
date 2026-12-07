---
title: "NSA Wants First Look, Taiwan Tumbles, Chrome Dumps P-256"
date: 2026-12-07T00:55:00-07:00
draft: false
tags: ["tech news", "security", "cryptography", "nvidia", "apple", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./monday --brief                  │
│                                      │
│  nsa ........ "show us first"        │
│  taiwan ..... -5% on nvidia review   │
│  chrome ..... bye bye, P-256 CAs     │
│  apple ...... an app store for bots? │
│                                      │
│  new week. same encryption anxiety.  │
└──────────────────────────────────────┘
```

The NSA reportedly wants to see AI code-breaking discoveries before anyone else does, and three of the biggest labs have already hit pause. Meanwhile Taiwan's stock market lost about 5% in a day over a single Nvidia filing. Here's your Monday catch-up.

---

## 1. The NSA Wants a Say in AI Crypto Research

Last week, AI labs said their models had found weaknesses in some of the cryptography that protects the internet. This weekend, the government's response started to take shape.

On **Sunday, December 6**, **Reuters** reported that the **NSA is weighing sweeping restrictions on AI-powered cryptography research**, citing two people familiar with the matter.

- **Already paused:** **Google**, **OpenAI** and **Anthropic** have paused AI-powered cryptography research at the agency's request, according to those sources. One source said Anthropic has been on hold since **October**; Google's work reportedly stalled in **November**.
- **On the table:** **US security clearances** for AI staff doing sensitive cryptography work, curbs that stop commercial AI users from hunting for weaknesses in encryption, and giving the NSA a **first look** at major code-breaking findings.
- **Still fuzzy:** it isn't clear whether these would become formal rules, how broadly they'd apply, or who would enforce them.
- **The critics:** security expert **Christopher Soghoian** told Reuters the effort would fail, because foreign AI companies would simply do the research American firms can't.

```
1990s:  "crypto is a munition"
2026:   "crypto *research* needs a clearance"
devs:   *quietly upgrading to ML-KEM anyway*
```

**Why it matters:** AI labs that train models with math skills may now find the hardest math off-limits without a government badge. And if the rules only bind US labs, the next big crypto finding may come from somewhere else.

> None of this is official yet. It's all from anonymous sources, and the NSA hasn't commented.

---

## 2. One Nvidia Filing, and Taiwan's Market Drops ~5%

**Taiwan's main stock index closed down about 5% on Monday, December 7**, Bloomberg and Reuters report. **TSMC** alone lost more than 4%.

What set it off was a line in Nvidia's late-filing notice to the SEC (filed **December 4**): the company is **"re-evaluating certain shipments of controlled products in Taiwan"** to check they follow US rules, and it needs more time to file its quarterly 10-Q.

- **The backdrop:** Taiwan's economy ministry says it's **working with US investigators** on possible illegal shipments of AI servers to China through third countries. It says several cases are already with prosecutors.
- **Not said:** Nvidia hasn't named the customers or the volume involved, and hasn't said any rules were actually broken.
- **The rumour mill:** reports claimed Nvidia told server makers to pause AI shipments. **Compal** and **ASUS** both denied it.

**Why it matters:** Taiwan builds a huge share of the world's AI servers. When Nvidia says "we're reviewing shipments," the whole supply chain feels it the next morning.

---

## 3. Chrome and Edge Are Dropping P-256 Certificate Authorities 🔐

If you run a website, this one is your homework. **Google** says **Chrome will stop trusting certificate authorities that use ECDSA P-256 keys on March 15, 2027.** Microsoft followed on **December 4** with the same plan for **Edge** (including apps built on **WebView2**).

- **What breaks:** if *any* CA in your certificate chain (root or intermediate) uses a P-256 key, visitors get a **full-page warning**. It doesn't matter when the certificate was issued.
- **What doesn't (yet):** P-256 keys in your *own* site certificate are still fine for now. This is about the CAs.
- **The fix:** get a chain built on **P-384** or **RSA** CA keys. BleepingComputer found big names, including **Google**, **Cloudflare**, **OpenAI** and the **FBI**, still using chains with P-256 CA keys.
- **The timing trap:** a 90-day certificate issued in mid-December is still "valid" on March 15, and Chrome will reject it that day if the chain uses P-256.

Chrome says it knows of no practical attack on P-256. Coming the same week as the AI crypto warnings, nobody is quite taking that at face value.

```
$ openssl s_client -connect yoursite.com:443 -showcerts
# look for "ASN1 OID: prime256v1" in the CA certs
# found one? time to talk to your CA
```

---

## 4. Apple Has Discussed an App Store for AI Agents

In his **Power On** newsletter on **Sunday**, Bloomberg's **Mark Gurman** reported that **Apple has discussed building an App Store for AI agents**.

- **The idea:** installing an app would also install its AI agent, a bit like how iMessage extensions come with apps today.
- **Why Apple cares:** if people stop opening apps and just ask an agent, the App Store's business is at risk. An agent store keeps Apple in the middle.
- **Status:** discussion only. Apple hasn't announced anything.

> Apps used to be the product. Now Apple might sell the thing that uses the apps for you. 🤖

---

## Lightning Round

- **F5 buys Zenity:** F5 is acquiring AI agent security startup **Zenity** for about **$700 million**, plus retention equity for staff. It's expected to close in F5's fiscal Q2 (January to March 2027). Securing agents is now a real business.
- **OpenAI copyright fight is back:** the **Second Circuit** revived **Raw Story** and **AlterNet**'s lawsuit against OpenAI on **December 4**. It's about OpenAI allegedly stripping author names and titles from articles (a DMCA claim). The court ruled only that the publishers can sue, not on whether OpenAI is liable.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| NSA | Weighing clearances and "first look" rules; Google, OpenAI, Anthropic paused | show your work, to us first |
| Taiwan | Index down ~5% after Nvidia's shipment review | one filing, one bad Monday |
| Chrome / Edge | P-256 CA keys distrusted from March 15, 2027 | check your cert chain |
| Apple | Discussed an App Store for AI agents | the store that sells the shopper |

Check your certificate chains, and see you tomorrow. 👋

---

## Sources

- Reuters via CNBC: [NSA is weighing restrictions on AI-powered cryptography work](https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html)
- Reuters via Yahoo News: [US NSA weighs sweeping restrictions on AI-powered cryptography research](https://www.yahoo.com/news/politics/articles/us-nsa-weighs-sweeping-restrictions-213901050.html)
- Bloomberg: [Taiwan Stocks Tumble 5% as Nvidia Reviews Chip Shipments](https://www.bloomberg.com/news/articles/2026-12-07/taiwan-stocks-tumble-5-as-nvidia-reviews-chip-shipments)
- Reuters via Yahoo News: [Taiwan working with US to investigate transshipment of AI servers to China](https://www.yahoo.com/news/us/articles/taiwan-working-us-investigate-transshipment-232544021.html)
- Taipei Times: [Nvidia flags Taiwan chip shipments in compliance review](https://www.taipeitimes.com/News/front/archives/2026/12/06/2003868960)
- Nvidia SEC filing: [Form NT 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)
- Google: [Keeping HTTPS connections safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/)
- BleepingComputer: [Google Chrome to block ECDSA P-256 CA certs amid cryptography warnings](https://www.bleepingcomputer.com/news/security/google-chrome-to-block-ecdsa-p-256-ca-certs-amid-cryptography-warnings/)
- gHacks: [Chrome and Edge will stop trusting P-256 certificate authorities](https://www.ghacks.net/2026/12/06/chrome-and-edge-will-stop-trusting-p-256-certificate-authorities-as-openai-and-anthropic-confirm-crypto-flaws/)
- Neowin: [Report: Apple wants to build an App Store for AI agents](https://www.neowin.net/news/report-apple-wants-to-build-an-app-store-for-ai-agents/)
- SecurityWeek: [F5 bets $700 million on AI agent security with Zenity deal](https://www.securityweek.com/f5-bets-700-million-on-ai-agent-security-with-zenity-deal/)
- GeekWire: [Seattle's F5 to buy AI agent security startup Zenity for $700M](https://geekwire.com/2026/seattles-f5-to-buy-ai-agent-security-startup-zenity-for-700m-as-it-raises-revenue-outlook)
- Raw Story: [Raw Story scores major legal victory in copyright battle with OpenAI](https://www.rawstory.com/open-ai-raw-story/)
