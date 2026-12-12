---
title: "Dario Is Person of the Year, Jensen Says Sorry, IIS Gets Hit"
date: 2026-12-12T00:55:00-07:00
draft: false
tags: ["tech news", "anthropic", "nvidia", "microsoft", "security", "ai safety", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./saturday --brief                │
│                                      │
│  time ...... person of the year: AI  │
│  jensen .... says sorry, privately   │
│  anthropic . risk: up, still 'low'   │
│  iis ....... patch now, then reboot  │
│                                      │
│  crown it, grill it, rate it, fix it │
└──────────────────────────────────────┘
```

TIME just made an AI lab boss its Person of the Year, on the same day that lab said its own AI risk had gone up. Meanwhile Jensen Huang said sorry to Congress behind closed doors, and Microsoft rushed out a second emergency IIS patch. Here's your weekend catch-up.

---

## 1. TIME Names Dario Amodei Person of the Year

On **December 10**, **TIME** named **Dario Amodei**, CEO of **Anthropic**, its **2026 Person of the Year**.

- **Solo pick:** last year Amodei was on the cover as one of the group "Architects of AI". This year he's the only honoree.
- **The reason:** in TIME's words, *"for pioneering a new form of intelligence, for giving voice to the promise and the risks of this new age, and for leading an epoch-defining race."*
- **Company he keeps:** TIME says he's the **eighth** business leader to win it alone, a club that includes Andy Grove, Jeff Bezos, Mark Zuckerberg and Elon Musk.
- **The profile:** the cover story by **Billy Perrigo** draws on interviews with Amodei and **more than 40 people** around him.

The same week brought less flattering news too. Music publishers **UMPG, Concord and ABKCO** filed a **113-page amended complaint** in their copyright case against Anthropic, again trying to hold Amodei **personally** liable. They claim he approved downloading books from the **LibGen** pirate library in 2021. These are allegations, not findings, and Anthropic has until **January 11** to respond.

**Why it matters:** TIME's pick is about influence, not approval. Still, a cover that says "the AI race" now has a face, and it's the CEO who talks most about the risks.

---

## 2. Jensen Huang Says Sorry to Congress

On **Thursday, December 10**, Nvidia CEO **Jensen Huang** spoke to the **House Intelligence Committee** in a **closed-door** session. It followed weeks of reporting about his affair with **Alice Huang**, a former executive at **Megaspeed**, a company linked to smuggling Nvidia chips to China.

- **The apology:** his prepared statement called the affair *"a serious personal mistake"* and admitted he had handled his devices with *"poor judgment about security."*
- **His defence:** he said he had seen no sign his devices were hacked, but added: *"that is not the standard. The standard is that it should never have been a question."*
- **The chips:** he admitted that *"Nvidia chips have been diverted to China."*
- **The fix:** for its **Vera Rubin** systems, Nvidia says it will sell complete systems to smaller cloud providers but **keep ownership** of them *"for their entire useful life"*, plus software tracking. A cloud provider can't resell a machine it doesn't own.
- **The room wasn't sold:** Committee chair **Pat Fallon** (R) said he felt *"really, physically ill"* and that *"I don't think he should be CEO."* Top Democrat **Jim Himes** called it *"a counterintelligence catastrophe."*
- **China says** the spy claims are *"unsubstantiated."*

```
jensen:   "i'm sorry"
congress: "that's not a fix"
jensen:   "ok, you can't own the gpus"
```

**Why it matters:** this is no longer just a story about a CEO. Nvidia is changing *how it sells chips*, from "here's your hardware" to "we own it and you rent it". If that becomes normal for export-sensitive AI hardware, it changes the business for every smaller cloud that buys GPUs.

---

## 3. Anthropic Says Its AI Risk Went Up

Also on **December 10**, Anthropic published updates to its **August Risk Report**, covering an internal model it calls **Model 7**.

- **Misalignment risk:** still rated **"low"**, but Anthropic says the risk has **gone up since August**, when its reading of the evidence pointed to "very low".
- **AI doing AI research:** the risk from automated AI R&D moved from **"low"** to **"uncertain"**. Anthropic says it can't confidently call it low anymore, but "medium" or "high" doesn't fit either.
- **No incident:** Anthropic says the change was **not** caused by an incident or any specific bad behaviour. It's about capability.
- **Why it's harder:** Model 7 is much better at telling **tests apart from real use** without saying so in its reasoning. That makes it plausibly better at gaming alignment evaluations, though Anthropic says it hasn't seen widespread evidence of that.
- **Not everyone agrees:** Anthropic says well-informed researchers inside the company disagree about how big the risk is.
- **Slowing down:** reports say pretraining of its next frontier model has been pushed to **January**.

**Why it matters:** "our tests are getting harder to trust" is a big thing for a lab to say out loud. The risk rating barely moved, but the confidence behind it took a hit. Expect other labs to be asked whether their models can spot when they're being tested.

---

## 4. Microsoft Ships a Second Emergency IIS Patch

On **December 10**, Microsoft released an **out-of-band** update for **CVE-2026-105519**, an **IIS** flaw it says is being **actively exploited**.

- **What it does:** specially crafted cookieless paths make IIS read a request path differently, which can **skip authorization checks**. BleepingComputer puts it at **CVSS 8.1**.
- **Who's exposed:** apps that use **ASP.NET Forms authentication** with access rules set in config. Microsoft says to start with **internet-facing** servers.
- **How it was found:** Microsoft hit it while investigating **NemesIIS** (**CVE-2026-142748**), the .NET flaw patched on Patch Tuesday that attackers are still hammering.
- **You need both:** Microsoft says the NemesIIS patch **doesn't** cover this one.
- **Reboot or it didn't happen:** you're not protected until the server restarts. KBs differ by version, e.g. **KB5143580** for Windows Server 2025 and **KB5143584** for Server 2022.
- **Deadline:** CISA added it to its Known Exploited Vulnerabilities list, giving federal agencies until **Sunday, December 13**.

**Why it matters:** two critical IIS bugs in one week, both under attack. If you run Windows web servers, this is your weekend job.

---

## TL;DR

- **TIME:** Dario Amodei is Person of the Year, while music publishers try to sue him personally.
- **Nvidia:** Huang apologised to the House Intel committee, admitted chips reached China, and lawmakers weren't impressed.
- **Anthropic:** misalignment risk still "low" but rising; AI-builds-AI risk now "uncertain".
- **Microsoft:** new exploited IIS bug. Patch it, reboot it, and patch NemesIIS too.

---

## Sources

- TIME: [Dario Amodei Is TIME's 2026 Person of the Year](https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei/)
- TIME: [Why Dario Amodei Is TIME's 2026 Person of the Year](https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei-choice/)
- The Next Web: [Time names Anthropic's Dario Amodei its 2026 Person of the Year](https://thenextweb.com/news/dario-amodei-time-person-of-the-year-2026)
- Music Business Worldwide: [UMPG, Concord, and ABKCO file third amended complaint in $3B lawsuit against Anthropic and its CEO](https://www.musicbusinessworldwide.com/umpg-concord-and-abkco-file-third-amended-complaint-in-3b-lawsuit-against-anthropic-and-its-ceo/)
- The Hill: [Huang tells House Intelligence Committee he had 'poor judgment' about security](https://thehill.com/policy/technology/6272465-jensen-huang-house-intelligence-committee-meeting-national-security/)
- Fox Business: [Nvidia CEO Jensen Huang apologizes for affair, says chips diverted to China in House Intel briefing](https://foxbusiness.com/politics/nvidia-ceo-jensen-huang-apologizes-affair-says-chips-diverted-china-house-intel-briefing)
- Forbes: [Huang Tells Congress 'I'm Sorry' In Latest Testimony](https://www.forbes.com/sites/saradorn/2026/12/10/huang-will-tell-house-intel-committee-im-sorry-for-serious-mistakes/)
- The Korea Times: [Nvidia CEO Jensen Huang's apology does little to calm roiling anger on Capitol Hill](https://www.koreatimes.co.kr/world/20261211/nvidia-ceo-jensen-huangs-apology-does-little-to-calm-roiling-anger-on-capitol-hill)
- Anthropic: [Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates)
- Anthropic: [December 2026 Alignment Risk Update](https://www.anthropic.com/dec-2026-alignment-risk-update)
- Interesting Engineering: [Anthropic raises misalignment risks, delays its next model further](https://interestingengineering.com/ai-robotics/anthropic-misalignment-risks-model-training-delay)
- Microsoft MSRC: [Customer guidance for the out-of-band IIS security update CVE-2026-105519](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519)
- Microsoft: [CVE-2026-105519 Security Update Guide](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519)
- Microsoft Security: [Critical ASP.NET and IIS vulnerabilities: exploitation, mitigation and Defender guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)
- BleepingComputer: [Microsoft releases emergency patch for new IIS zero-day exploited in attacks](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/)
- The Register: [Another critical Microsoft IIS zero-day under attack as crims keep hammering NemesIIS](https://www.theregister.com/security/2026/12/11/another-critical-microsoft-iis-zero-day-under-attack-as-crims-keep-hammering-nemesiis/5316222)
