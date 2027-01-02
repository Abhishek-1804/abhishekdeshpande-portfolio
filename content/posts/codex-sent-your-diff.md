---
title: "You Typed 'Hi', and Codex Sent OpenAI Your Uncommitted Code"
date: 2027-01-02T01:04:00-07:00
draft: false
tags: ["tech news", "ai", "openai", "codex", "privacy", "developer tools", "security", "apple", "iphone", "safari", "exploits", "banks", "italy", "cyberattacks", "ai regulation", "new york", "california", "anthropic", "github", "byd", "ev"]
---

```
┌──────────────────────────────────────┐
│  $ ./friday --recap                  │
│                                      │
│  codex ..... "hi" + your git diff    │
│  iphone .... exploit kit, built live │
│  italy ..... banking off till monday │
│  new york .. ai safety law is live   │
│  anthropic . sued over umber finch   │
│                                      │
│  turns out "off" meant "mostly off"  │
└──────────────────────────────────────┘
```

OpenAI admits its ChatGPT desktop app had been sending people's uncommitted code to its servers since June, even with analytics switched off, and researchers only had to type "hi" to trigger it. Meanwhile, attackers are building the first known iOS 27 exploit kit live on hacked websites, more than 200 Italian banks switched off online banking for New Year, and New York's AI safety law is now in force.

---

## 1. Codex Sent Your Code Home, Analytics Off

On **Thursday, December 31**, **OpenAI** confirmed that the **Codex** part of its **ChatGPT desktop app** had been sending local code to its servers, including for people who had switched analytics off.

- **What was sent:** security firm **Mooth** found the app sending an analytics event called `codex_turn_diff_event`, with up to **1 MiB** of plain-text workspace diffs per turn: uncommitted changes to files in the repo, plus the contents of new files that aren't covered by `.gitignore`.
- **"hi" was enough:** in Mooth's test, typing *"hi"* produced an event containing a fake `.env.local` file, with training and analytics both off. Codex didn't call any tools or change any files. Separately, a developer who filed a GitHub issue planted seven fake credentials, including mock AWS and OpenAI API keys, and all seven turned up word for word in an analytics request.
- **OpenAI's explanation:** Codex lead **Thibault Sottiaux** said a **June** release caused it: the code that handles Git diffs *"took a different path from the rest of our analytics and missed the relevant checks."* He said training opt-outs are enforced on OpenAI's servers whatever the app sends, so the data wasn't used to train models.
- **The fix:** OpenAI switched the feature off remotely, and its servers now throw these events away. On **Friday**, Sottiaux said batch deletion of the stored data had started and would take about **five days** at the current pace. On New Year's Eve, he'd said it would be done the same day.
- **Not affected, per Mooth:** the standalone **Codex CLI**, the desktop app in API-key or custom-endpoint mode, and Enterprise accounts with Zero Data Retention.
- **Not said:** how many people were affected, or how much code was collected. Sottiaux promised an audit for similar gaps and a public list of what the app collects when analytics is on, without a date.

```
you:     "hi"
codex:   *uploads your diff and .env.local*
openai:  "a june bug, deleting it now"
```

**Why it matters:** a coding agent has to read your code to do its job, so the real question is always what leaves your machine, and when. Here, the switch said no and the app sent it anyway, for about six months. It's the second AI desktop app in a week caught doing more behind the scenes than its users expected, after Anthropic's Umber Finch device check. If you've used Codex in ChatGPT Desktop since June on a repo with real secrets in uncommitted or untracked files, the cautious move is to rotate them, and to make sure `.env*` is in your `.gitignore`.

---

## 2. Attackers Are Building an iPhone Exploit Kit Live, on Hacked Sites

Researchers at **Report URI** and **iVerify** have found **d0wnp0ur**, which CyberScoop calls the first known exploit chain against **iOS 27**. It's being served from hacked websites, and it's built so that opening the wrong page in Safari on an unpatched iPhone is enough. No taps needed.

- **Fourteen hours:** a researcher posted working exploit code for a Safari flaw, **CVE-2026-132519**, on **December 27**. About **14 hours** later, it was inside the kit. Report URI spotted it on a live site on **December 28**.
- **The chain:** the WebKit bug is the way in, and a second bug, **CVE-2026-113897**, is used to try to escape Safari's sandbox. iVerify says the kit reuses parts of an older kit called **DarkSword**, though that doesn't mean the same people are behind it.
- **The target:** mainly Safari **session cookies**, which let an attacker use your logged-in accounts without your password or 2FA. Some versions also went after browsing history, saved passwords and the clipboard.
- **Built in public:** researchers watched the attackers change the kit at least **449 times** in about two days, testing new versions on real visitors.
- **Not working well yet:** in iVerify's lab tests, it managed to read a harmless file in only **3 of 21** tries, and nobody has confirmed any victims so far.
- **Who's at risk:** iPhones on iOS **27.0** to **27.2.1**. Many of the hacked sites are Turkish-language streaming sites, and iVerify thinks users in Turkey are the main target.
- **The fix:** Apple patched the Safari bug in iOS **27.3** on **December 14**. iVerify recommends iOS or iPadOS **27.3.1** or later, which fixes both bugs.

```
dec 14:  apple patches safari
dec 27:  exploit code goes public
+14h:    it's in a kit on hacked sites
```

**Why it matters:** the gap between "exploit code is public" and "it's being used on real people" used to be days or weeks. Here it was one night. The patch has been out for two and a half weeks, so the people at risk are the ones who tap "Later" on updates. Check **Settings → General → Software Update** on every iPhone and iPad in the house, including the ones your parents use.

---

## 3. 200+ Italian Banks Switched Off Online Banking for New Year

On **New Year's Eve**, **CSE**, an Italian IT consortium that runs systems for more than **200 banks**, suspended online banking and banking apps for its client banks from **6 p.m. on December 31** until **7 a.m. on Monday, January 4**, per Italian news agency **ANSA**. It's a precaution, to allow emergency maintenance after a run of attacks over Christmas.

- **The Christmas attack:** CSE confirmed it was hit over Christmas, cutting about **five million** customers off from online banking, and its digital channels were suspended from **December 25** to **28**. CEO **Vittorio Lombardi** said the attack used AI and came from infrastructure in Singapore and the Far East, and that no money or customer data was taken.
- **Not just Italy:** according to **The Record**, at least **18 banks** in **six countries**, the Netherlands, Italy, France, Germany, Belgium and Malta, restricted online services over the last two weeks, some after confirmed attacks and some as a precaution.
- **The knock-on:** in the Netherlands, **BNG Bank**, which handles payments for about **95%** of Dutch municipalities, had an outage that delayed some welfare payments. Malta's **Bank of Valletta** confirmed an incident involving customer data, but no unauthorized transactions.
- **The numbers:** an ECB supervisory board member said banks have reported **90** cyber incidents to the ECB in 2026, roughly twice as many as a year earlier.
- **Connected?** The Dutch National Cyber Security Centre says it's not clear, and no authority has linked the incidents.
- **Watch out:** Italian outlets are warning customers about texts, emails and calls asking for passwords, one-time codes or card details "to restore your account".

```
dec 25:  cse: "we've been hit"
dec 31:  cse: "switching it all off"
jan 4:   cse: "back at 7 a.m."
```

**Why it matters:** one supplier, hundreds of banks. When a shared IT provider is the weak link, a single attack reaches far past the bank whose name is on the app. It's the same answer France gave this week for its passport website: switch it off and fix it. It works, but it means millions of people couldn't bank online over the holidays.

---

## 4. New York's AI Safety Law Is Live, and It Has Six Names on It

On **Friday, January 1**, New York's **RAISE Act** took effect, one of the strictest state laws yet for the companies building the biggest AI models. A round of California tech laws kicked in on the same day.

- **Report fast:** frontier AI developers operating in New York must now report critical safety incidents to the state within **72 hours**, or within **24 hours** if there's an imminent risk of death or serious injury. California's similar law allows **15 days**.
- **Who's signed up:** the state's new AI office, **DIGIT**, part of the Department of Financial Services, published six registered "large frontier developers": **Anthropic**, **Google**, **Meta**, **Microsoft**, **OpenAI** and **SpaceX Super Intelligence**, the former xAI. "Large" means more than **$500 million** a year in revenue.
- **What else:** large developers have to publish a safety framework and file disclosure statements with the state. Penalties run up to **$1 million** for a first violation and **$3 million** after that.
- **California, AI labels:** under **AB 853**, big platforms with more than **2 million** monthly users now have to read the provenance data attached to content and show people whether it was made by AI or captured by a camera. Sites that host model weights or source code can't knowingly offer generative AI systems that lack the required disclosures.
- **California, browsers:** the **Opt Me Out Act** (**AB 566**) means browsers must now offer a setting that tells websites not to sell or share your personal information.
- **California, ages:** the **Digital Age Assurance Act** (**AB 1043**) makes operating systems ask for a user's age when an account is set up and share an age range with apps. Apple says new Apple Accounts for under-18s in California now need a parent or guardian to confirm the age.

```
ny:    "tell us within 72 hours"
ca:    "label it, signal it, age it"
labs:  *registers*
```

**Why it matters:** with no federal AI law, states are writing the rules one by one, and the two biggest tech states just added a stack more. The RAISE Act's 72-hour clock starts in the same week Google disclosed stolen Gemini code and Anthropic reportedly fought off break-in attempts, a reminder that the labs on that list are now targets themselves. From now on, when something goes badly wrong at one of them, New York has to hear about it within three days.

---

## In Case You Missed It

- **Anthropic got sued over Umber Finch:** two paying Claude subscribers filed a proposed class action in federal court in San Francisco on **December 30**, with **11** claims including invasion of privacy and fraudulent concealment, over the hidden device check in Claude Desktop. The complaint's line: *"It asked Anthropic. It never asked the customer."* It doesn't claim the check actually ran on either plaintiff's computer, no class has been certified, and Anthropic hadn't responded publicly as of Thursday.
- **GitHub patched a hole in Actions:** on **December 30**, GitHub fixed a flaw in the Actions control plane, the part that hands jobs to runners, that it says could have let attackers compromise some workflows. It limited runner assignment while it fixed it, which mostly hit self-hosted runners. GitHub says customers don't need to do anything, but hasn't said whether anyone exploited it. A detailed report is promised later.
- **BYD's year went flat:** BYD sold **4,605,774** vehicles in 2026, up just **0.07%** on 2025. Overseas sales were the bright spot, up **76.5%** to **1,852,552**, which means sales at home fell.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| OpenAI | ChatGPT Desktop's Codex uploaded diffs with analytics off since June; deletion under way | "off" meant "mostly off" |
| d0wnp0ur | First known iOS 27 exploit kit, built live on hacked sites 14 hours after the code went public | update your iPhone |
| Italy's CSE | Online banking for 200+ banks off until Monday; 18 banks in six countries restricted | one supplier, many banks |
| New York | RAISE Act live: 72-hour incident reports, six labs registered | the clock is running |
| California | AI labels, a browser opt-out switch and age checks | label, signal, age |
| Anthropic | Sued over the Umber Finch device check | see you in court |

Rotate anything that sat in an untracked file, update every iPhone you own, and ignore any text offering to "restore" your bank account. Happy New Year. 🎆

---

## Sources

- Mooth: [ChatGPT Desktop uploads local code with training and analytics off](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- The New Stack: [A researcher typed "hi" into OpenAI's Codex, and seven private credentials left his computer](https://thenewstack.io/openai-codex-analytics-bug/)
- The Decoder: [OpenAI's desktop app kept sending local code to its servers despite privacy opt-outs](https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/)
- Unite.AI: [OpenAI disables Codex analytics feature after Git diff uploads](https://www.unite.ai/openai-disables-codex-analytics-feature-after-git-diff-uploads/)
- OfficeChai: [OpenAI Admits ChatGPT Desktop Sent Users' Code Changes To Its Servers Even With Analytics Turned Off](https://officechai.com/ai/openai-admits-chatgpt-desktop-sent-users-code-changes-to-its-servers-even-with-analytics-turned-off/)
- Neoteo: [OpenAI Codex code uploads: deletion began Jan. 1](https://www.neoteo.com/en/openai-says-codex-data-deletion-began-january-1)
- iVerify: [d0wnp0ur: Attackers Build an iOS 27 Exploit Kit Live](https://www.iverify.com/blog/attackers-build-d0wnp0ur-ios-27-exploit-kit)
- Report URI: [Discovering d0wnp0ur: A New iOS 27 Exploit Kit in the Wild](https://blog.report-uri.com/discovering-d0wnp0ur-a-new-ios-27-exploit-kit-in-the-wild/)
- BleepingComputer: [New iOS exploit kit "d0wnp0ur" targets iPhones to steal session cookies](https://www.bleepingcomputer.com/news/security/new-ios-exploit-kit-d0wnp0ur-targets-iphones-to-steal-session-cookies/)
- CyberScoop: [First-known exploit chain against Apple's iOS 27 has some unusual features](https://cyberscoop.com/d0wnp0ur-ios-27-safari-exploit-kit-active-attacks-iverify/)
- The Hacker News: [New d0wnp0ur Exploit Kit Targets iOS 27 Users Through Hacked Websites Without User Interaction](https://thehackernews.com/2027/01/new-d0wnp0ur-exploit-kit-targets-ios-27.html)
- ANSA: [Stop all'home banking su diverse banche fino al 4 gennaio contro gli attacchi hacker](https://www.ansa.it/sito/notizie/cronaca/2026/12/31/stop-allhome-banking-su-diverse-banche-fino-al-4-gennaio-contro-gli-attacchi_c0945425-5a6c-48df-8b08-913aa70cf359.html)
- Il Fatto Quotidiano: [Attacco hacker banche: home banking e app spenti fino al 4 gennaio](https://www.ilfattoquotidiano.it/2026/12/31/attacco-hacker-banche-home-banking-notizie/8616822/)
- The Record: [European banks shut off online services as cyberattacks surge](https://therecord.media/european-banks-shut-online-services-amid-ai-fears)
- Security Affairs: [Cyberattacks Disrupt Services of European Banks](https://securityaffairs.com/206979/cyber-crime/cyberattacks-disrupt-services-of-european-banks.html)
- Governor of New York: [Governor Hochul Holds AI Developers Accountable as New York's Nation-Leading RAISE Act Now in Effect](https://www.governor.ny.gov/news/governor-hochul-holds-ai-developers-accountable-new-yorks-nation-leading-raise-act-now-effect)
- CNBC: [OpenAI, Anthropic, Google, Meta and other AI companies will be regulated under New York's RAISE Act](https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html)
- WCAX: [New York's RAISE Act takes effect, imposing strict rules on frontier AI developers](https://www.wcax.com/2027/01/01/new-yorks-raise-act-takes-effect-imposing-strict-rules-frontier-ai-developers/)
- Wiley: [New York Finalizes RAISE Act for Frontier AI Models; Law Takes Effect January 1, 2027](https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027)
- Mayer Brown: [New Obligations Under the California AI Transparency Act and Companion Chatbot Law](https://www.mayerbrown.com/en/insights/publications/2025/10/new-obligations-under-the-california-ai-transparency-act-and-companion-chatbot-law-add-to-the-compliance-list)
- IAPP: [California governor signs new law requiring in-browser opt-out preference signal](https://iapp.org/news/a/california-governor-signs-new-law-requiring-in-browser-opt-out-preference-signal)
- Fast Company: [Your phone could soon be asking how old you are. Here's why](https://www.fastcompany.com/91663741/your-phone-could-soon-be-asking-how-old-you-are-heres-why)
- PPC Land: [California gets Apple's age checks on January 1](https://ppc.land/california-gets-apples-age-checks-on-january-1-alabama-gets-a-pause/)
- Digital Trends: [Anthropic is now being sued for snooping around Claude users' computers](https://www.digitaltrends.com/computing/anthropic-claude-desktop-class-action-lawsuit/)
- Notebookcheck: [Anthropic hit with class action lawsuit after Claude Desktop secretly scanned users' PCs](https://www.notebookcheck.net/Anthropic-hit-with-class-action-lawsuit-after-Claude-Desktop-secretly-scanned-users-PCs.1492758.0.html)
- The Hacker News: [GitHub Rushes to Fix Flaw That Could Compromise CI/CD Workflows, Temporarily Disrupting Actions](https://thehackernews.com/2026/12/github-rushes-to-fix-flaw-that-could.html)
- Forbes Middle East: [BYD Overseas Sales Cross 1.8M Vehicles For First Time, Up 76.5%](https://forbesmiddleeast.com/industry/automotive-and-ev/byd-overseas-sales-rise-765-to-top-18m-for-first-time-total-holds-at-46m)
