---
title: "Trump Won't Sign the Chip Bill, and Gemini Won't Crack Codes"
date: 2026-12-28T01:05:00-07:00
draft: false
tags: ["tech news", "ai", "chips", "export controls", "china", "google", "gemini", "cryptography", "security", "crypto", "github", "sk hynix", "memory", "hacker news", "open source"]
---

```
┌──────────────────────────────────────┐
│  $ ./weekend --wrap-up               │
│                                      │
│  trump ..... won't sign, won't veto  │
│  gemini .... won't help crack codes  │
│  hackers ... $13.58m in 12 minutes   │
│  sk hynix .. hbm4e, ahead of time    │
│  hn ........ no one's using anything │
│                                      │
│  won't sign, won't crack, won't use  │
└──────────────────────────────────────┘
```

Three days after saying "I'm going to sign it", Trump now says he won't sign the chip export bill, and won't veto it either, so it becomes law anyway. Meanwhile, Google is teaching Gemini to refuse codebreaking, hackers suspected of using AI hit accounts linked to 50+ Chinese payment firms and took $13.58 million from a Turkish exchange in 12 minutes, SK hynix started making HBM4E early, and Hacker News wants to know why nobody uses anything.

---

## 1. Trump Won't Sign the Chip Bill. It Becomes Law Anyway.

On **Sunday, December 27**, **President Trump** said on Truth Social that he won't sign the **Export Controls Modernization Act**, the chip export bill Congress passed without a single vote against. He isn't vetoing it either, so it becomes law without his signature.

- **The U-turn:** on **Thursday** he told NBC News: *"I think it's a bill that can cause lots of problems but I'm going to sign it."*
- **His reasons now:** the bill is *"not necessary, and does serious damage to our relationship with China,"* he wrote, and it *"hurts the Farmers of the United States more than any other Legislation ever put forth."* He said a Chinese pledge to buy large amounts of US farm goods was now *"DEAD"*, without giving details.
- **The sign-off:** he will *"allow this misguided Legislation to move forward, but will not sign it."*
- **How that works:** a bill the president neither signs nor vetoes within 10 days (Sundays excepted) becomes law. That window closes before this Congress ends on **January 3**, so there's no pocket veto. Reports put the date at **January 1** or **2**.
- **Why no veto:** it passed the Senate by unanimous consent and the House **331-0**. A veto would very likely be overridden.
- **What it does:** per NBC News, it bans exports of the most advanced AI chips to China for at least **18 months** and requires location checks on exported chips to catch smuggling. It also gives Congress advance notice of, and more say over, chip sales to China, and limits sales of chipmaking tools abroad.
- **Beijing:** China already warned on Thursday of *"resolute countermeasures"* if the law is implemented.

```
thursday: "i'm going to sign it"
sunday:   "i will not sign it"
calendar: "january 1 works for me"
```

**Why it matters:** the outcome hasn't changed: tighter chip export rules arrive within a week. What has changed is who's enforcing them. The administration that will run these rules now calls them misguided, and Beijing has promised a response. For chipmakers selling to China, Nvidia above all, that means stricter rules and a messier relationship at the same time.

---

## 2. Google Teaches Gemini to Say No to Codebreaking

On **Sunday, December 27**, **Google DeepMind** said it's rolling out dedicated "cryptanalysis safeguards" on its newest models, **Gemini Carbon** and **Neon**.

- **What's blocked:** using Gemini to break widely used cryptographic schemes, *"weaken hardness assumptions underlying cryptography, or reduce the gap between computational complexity classes in ways that impact cryptography."* In plain English: no help hunting for the maths shortcut that would make today's encryption crackable.
- **What's still fine:** users should still be able *"to port their code to post-quantum cryptography and to secure their software with cryptographic libraries,"* and textbook study of cryptography and cryptanalysis stays supported.
- **The policy:** Google is also updating its Generative AI Prohibited Use Policy to spell out the ban, citing *"extensive discussions with defenders and engagement with the U.S. government."*
- **The cost:** Google admits the filters will sometimes refuse legitimate requests, and says it's working to cut those false positives.
- **Why now:** on **December 2**, the **NSA** told operators of national security systems to speed up their move to post-quantum cryptography, citing unnamed discoveries disclosed by frontier AI companies. It said those discoveries don't pose an immediate, widespread threat. Days later, **Anthropic** and **OpenAI** said their researchers had found weaknesses in some widely used cryptography while testing unreleased models, and Anthropic changed its usage policy to ban using Claude to develop new ways of breaking it.
- **Three for three:** Google is now the third big US lab to fence this off. Anthropic estimated its version would affect fewer than **0.006%** of Opus sessions.

```
you:    "help me move to post-quantum"
gemini: "happy to!"
you:    "now help me break rsa"
gemini: "i'm afraid i can't do that"
```

**Why it matters:** when three rival labs put the same lock on the same door within a month, they're taking the risk seriously. Nobody has said publicly what the AI-found weaknesses are or which algorithms they touch. For everyone else, the practical move is the NSA's: start your post-quantum migration now. Gemini will still help with that part.

---

## 3. Suspected AI Hackers Go After the Money Pipes

On the night of **Thursday, December 24**, hackers using AI tools broke into settlement accounts linked to more than **50** Chinese third-party payment firms, **Caixin** reported this weekend, citing industry sources. Bloomberg and the South China Morning Post picked up the report.

- **How:** the attackers got into companies' ERP and office automation systems, changed code, and sent unauthorized payment instructions to banks through direct bank-to-company payment links.
- **The damage:** one company lost several million yuan. Total losses and the full list of victims aren't known yet.
- **The AI part:** Caixin didn't say which AI tools were used.
- **The response:** ERP vendor **Kingdee** advised customers to suspend direct bank-linked payment services until extra checks are in place, according to reports.

Over in Turkey, crypto exchange **Paribu** published a preliminary report on a **December 22** attack that took **$13.58 million** from its hot wallet in **39** withdrawals over about **12 minutes**.

- **The way in:** a SQL injection flaw in an unnamed third-party *security* product. Its logs held an employee's GitHub session cookie.
- **The clever bit:** Paribu required GPG-signed code changes. But edits made in GitHub's web interface are signed by GitHub itself, so the attacker's changes passed the check. That got them to deployment keys.
- **What kept it from getting worse:** the attacker created **253** fake withdrawal records. Paribu's custody system refused to sign **214** of them because they broke its transfer limits.
- **Customers:** Paribu says customer accounts, balances and blockchain signing keys weren't touched. It has already covered more than half the loss from its own funds, and prosecutors are investigating.
- **The AI part:** CEO **Yasin Oral** said the speed and precision point to advanced AI, and the report cites a "reasonable suspicion" that an uncensored language model or an AI-based attack tool was used. That's Paribu's own assessment, not a confirmed forensic finding.

```
security tool: "i'm here to protect you"
its logs:      "here's a github cookie"
attacker:      "12 minutes is plenty"
```

**Why it matters:** neither attack needed to break into a bank or steal a signing key. Both went through pipes that were already trusted: ERP systems allowed to tell banks to pay, and a code repo allowed to deploy. Two checks worth doing this week: treat your security tools' logs as secrets, and if your pipeline trusts "signed", check *who* signed. GitHub's own web signature counts too.

---

## 4. SK hynix Starts Making HBM4E Early

On **Sunday, December 27**, **SK hynix** said it has finished developing **HBM4E**, the next generation of the stacked memory that sits next to AI chips, and started mass production ahead of schedule.

- **What's shipping:** an **8-high**, **32GB** stack built from 32Gb DRAM dies on its sixth-generation 10nm-class (**1c**) process, on a **12nm** base die.
- **The specs:** more than **16Gbps** per pin, and more than **20%** better power efficiency than HBM4, the company says.
- **Why 8-high first:** the **12-high, 48GB** version was sampled in **June**, but customer demand shifted toward the 32GB, 8-layer configuration, so SK hynix pulled that one forward.
- **The pitch:** *"By starting mass production early, we can supply production-grade units for qualification to multiple global customers and accelerate system-level optimization tailored to their needs."*
- **Not said:** no customers named, no volumes, and no mass-production date for the 12-high version.
- **The race:** **Samsung** reportedly plans HBM4E mass production in the first half of **2027**.

```
ai chips: "more memory. faster."
sk hynix: "32gb, eight floors, today"
samsung:  "see you in 2027"
```

**Why it matters:** AI chips are increasingly held back by memory, not maths. Whoever gets its HBM qualified first gets next year's orders. Note the fine print: "mass production" here means production-grade parts for customers to test, not memory already shipping inside finished systems.

---

## 5. Hacker News: Everyone's Building, Nobody's Using

The two biggest threads on Hacker News this weekend were both about what happens when AI makes software cheap to build.

- **The post:** on **Saturday**, user **thelamer** posted *"Tell HN: Everyone is building something and no one is using anything."* The argument: software has *"a serious supply and demand problem"*. Decent projects ship every day and nobody installs them, because everyone in a niche now builds their own. It drew about **1,700** points and more than **1,200** comments.
- **The pushback:** some commenters shared real download numbers for their own projects. Others said the post had no data, and that showing a finished thing to other builders and waiting just doesn't work any more. A few expect the flood to fade once the novelty wears off.
- **The essay:** on **Sunday**, developer **Josh Strange** published *"Pulling Up the Ladder, Locking Down the Future"*, arguing that frontier labs restrict what users can build in the name of safety while keeping fewer limits for themselves and chosen partners. He points to moves like Anthropic's plan to stop Claude helping outsiders with LLM pretraining research. His answer: open models. It passed **1,000** points too.
- **The timing:** it landed the same day Google added a new set of refusals to Gemini.

```
2009:  "there's an app for that"
2026:  "i built my own app for that"
model: "i won't help build that"
```

**Why it matters:** building got cheap; getting users didn't. And under both threads sits the same question: when AI writes most of the code, who decides what it's allowed to write?

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Chip bill | Trump won't sign it, won't veto it; law by Jan 1-2 | "i will not sign it" |
| Gemini | Cryptanalysis safeguards on Carbon and Neon | three for three |
| AI heists | 50+ Chinese payment firms hit; Paribu loses $13.58M in 12 min | trusted pipes |
| SK hynix | HBM4E mass production starts early, 8-high first | eight floors, today |
| Hacker News | "Everyone is building, no one is using"; "pulling up the ladder" | who gets to build? |

Start that post-quantum migration, check who signs your commits, and maybe go use something a friend built. Have a good week. 🔐

---

## Sources

- CNBC: [Trump says he will let export-control bill become law without his signature](https://www.cnbc.com/2026/12/27/trump-chip-export-control-bill.html)
- NBC News: [In a reversal, Trump says he will not sign export control bill but will allow it to become law](https://www.nbcnews.com/politics/white-house/trump-wont-sign-ai-chip-export-bill-unanimously-passed-cong-rcna616142)
- ABC News: [Trump says he won't sign chip export control bill but will let it become law](https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507)
- The Hill: [Trump says he will not sign chip export bill because it's 'not necessary'](https://thehill.com/homenews/administration/6303235-trump-refuses-sign-export-controll-bill/)
- Fox Business: [Trump says he won't sign AI chip export bill, cites damage to farmers and China ties](https://www.foxbusiness.com/politics/trump-says-he-wont-sign-ai-chip-export-bill-cites-damage-farmers-china-ties)
- South China Morning Post: [Trump says he won't sign 'misguided' China chip bill, will let it become law](https://www.scmp.com/news/us/politics/article/3379474/trump-says-he-wont-sign-misguided-china-chip-bill-will-let-it-become-law)
- SiliconANGLE: [Trump flip-flops on chip export bill, says he won't sign it after all, but will allow it to become law](https://siliconangle.com/2026/12/27/trump-flip-flops-on-chip-export-bill-says-he-wont-sign-it-after-all-but-will-allow-it-to-become-law)
- NBC News: [House passes AI chip export restrictions, sending bill to Trump's desk](https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847)
- House Select Committee on the CCP: [House Passes Moolenaar-Backed Export Control Legislation](https://chinaselectcommittee.house.gov/media/press-releases/house-passes-moolenaar-backed-export-control-legislation)
- Global Times: [China urges US to stop weaponizing tech issues, warns of countermeasures if chip-related bill is implemented: FM](https://www.globaltimes.cn/page/202612/1376830.shtml)
- TechCrunch: [Google says it's adding guardrails to prevent Gemini from weakening cryptography](https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/)
- 9to5Google: [Google adding 'cryptanalysis safeguards' to Gemini Neon and Carbon](https://9to5google.com/2026/12/27/gemini-neon-carbon-safeguards/)
- Investing.com (Reuters): [Google rolls out Gemini safeguards to curb cryptography risks](https://www.investing.com/news/stock-market-news/google-rolls-out-gemini-safeguards-to-curb-cryptography-risks-5104213)
- Gizmodo: [Google Says It's Adding Safeguards to Gemini Aimed at Preventing a Cryptography Apocalypse](https://gizmodo.com/google-says-its-adding-safeguards-to-gemini-aimed-at-preventing-a-cryptography-apocalypse-2000856815)
- TestingCatalog: [Google DeepMind adds cryptanalysis safeguards to Gemini](https://www.testingcatalog.com/google-deepmind-adds-cryptanalysis-safeguards-to-gemini/)
- OfficeChai: [Google adds cryptanalysis safeguards to Gemini 4 Carbon and Neon, joins Anthropic and OpenAI in restricting AI use for breaking cryptography](https://officechai.com/ai/google-adds-cryptanalysis-safeguards-to-gemini-4-carbon-and-neon-joins-anthropic-and-openai-in-restricting-ai-use-for-breaking-cryptography)
- VentureBeat: [NSA cites AI discoveries in encryption warning, and a cryptographer says the threat may not require quantum computers](https://venturebeat.com/security/nsa-cites-ai-discoveries-in-encryption-warning-as-a-cryptographer-says-the-threat-may-not-require-quantum-computers)
- The Hill: [NSA calls for encryption update after AI security risk discoveries](https://thehill.com/policy/technology/6255787-nsa-urges-pqc-transition/)
- GadgetReview: [Anthropic and OpenAI disclose cryptographic weaknesses found in unreleased models](https://www.gadgetreview.com/anthropic-and-openai-disclose-cryptographic-weaknesses-found-in-unreleased-models-as-external-safety-evaluators-award-d-grades)
- Mobile World Live: [Anthropic bans using Claude to break encryption](https://www.mobileworldlive.com/ai-cloud/anthropic-bans-using-claude-to-break-encryption/)
- BankInfoSecurity: [Anthropic bans AI research into breaking cryptography](https://bankinfosecurity.com/anthropic-bans-ai-research-into-breaking-cryptography-a-33648)
- Bloomberg: [China Payment Accounts Hit in Christmas Eve Cyberattacks: Caixin](https://www.bloomberg.com/news/articles/2026-12-27/china-payment-accounts-hit-in-christmas-eve-cyberattacks-caixin)
- South China Morning Post: [AI hacks target Chinese corporate payment links to banks, causing millions in losses: report](https://www.scmp.com/tech/tech-trends/article/3379453/ai-hacks-target-chinese-corporate-payment-links-banks-causing-millions-losses-report)
- Tech360.tv: [AI Hacks Hit Chinese Corporate Payment Links to Banks, Caixin Reports](https://www.tech360.tv/ai-hacks-hit-chinese-corporate-payment-links-to-banks-caixin-reports)
- ShiftDelete.Net: [Paribu says AI-assisted hacker took $13.58M via a security tool](https://shiftdelete.net/en/paribu-preliminary-report-attack-ai-sql-injection-github-cookie)
- CoinReporter: [Paribu links $13.6 million hot wallet theft to third-party security flaw](https://www.coinreporter.io/2026/12/turkey-paribu-links-13-6-million-theft-security-tool-flaw/)
- TokenPost: [Paribu links $13.6 million theft to third-party software flaw](https://www.tokenpost.com/news/technology/82723)
- COINOTAG: [Paribu hack took 12 minutes, report cites GitHub cookie](https://en.coinotag.com/paribu-12-minute-hack-traced-to-github-cookie)
- Log (Turkish): [Paribu, 13,6 milyon dolarlık kripto varlık hırsızlığına ilişkin ön bulgu raporunu paylaştı](https://www.log.com.tr/paribu-136-milyon-dolarlik-kripto-varlik-hirsizligina-iliskin-on-bulgu-raporunu-paylasti/)
- GitHub Docs: [About commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification)
- SK hynix Newsroom: [SK hynix Completes Development and Begins Mass Production of 'HBM4E'](https://news.skhynix.com/en/mass-production-hbm4e/)
- The Korea Herald: [SK hynix starts HBM4E mass production early in race with Samsung](https://www.koreaherald.com/article/10980908)
- The Korea Times: [SK hynix begins mass production of HBM4E](https://www.koreatimes.co.kr/business/companies/20261227/sk-hynix-begins-mass-production-of-hbm4e)
- SiliconANGLE: [SK hynix's next-gen, eight-layer HBM4E memory chip enters mass production](https://siliconangle.com/2026/12/27/sk-hynixs-next-gen-eight-layer-hbm4e-memory-chip-enters-mass-production/)
- Electronics Weekly: [HBM4E moves into mass production early](https://www.electronicsweekly.com/news/business/hbm4e-moves-into-mass-production-early-2026-12/)
- Hacker News: [Tell HN: Everyone is building something and no one is using anything](https://news.ycombinator.com/item?id=51061881)
- Josh Strange: [Pulling Up the Ladder, Locking Down the Future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/)
- Lobsters: [Pulling Up the Ladder, Locking Down the Future (discussion)](https://lobste.rs/s/agmk58/pulling_up_ladder_locking_down_future)
- MindPattern: [Building got cheap. Finding users didn't.](https://mindpattern.ai/s/2026-12-27-building-got-cheap-finding-users-didn-t)
- Tom's Guide: [Anthropic makes controversial decision to block Claude from being used to pretrain new AI models](https://www.tomsguide.com/ai/bad-guys-are-bypassing-your-safeguards-easily-anthropic-makes-controversial-decision-to-block-claude-from-being-used-to-pretrain-new-ai-models)
- Bloomberg Government: [Anthropic Accused of Undercutting Rivals With Claude Limits](https://news.bgov.com/legal-ops-and-tech/anthropic-accused-of-undercutting-rivals-with-claude-limits)
