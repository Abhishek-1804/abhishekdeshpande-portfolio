---
title: "DeepSeek's $250B IPO, Claude Duet Goes Global, GitLab's Hidden Prompt"
date: 2026-12-11T01:00:00-07:00
draft: false
tags: ["tech news", "deepseek", "anthropic", "gitlab", "google", "ai agents", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./friday --brief                  │
│                                      │
│  deepseek .. $250B ipo, maybe        │
│  claude .... duet: no more waitlist  │
│  gitlab .... <div hidden> hi agent   │
│  google .... 8 hours of audio, $1.52 │
│                                      │
│  list it, ship it, hide it, hear it  │
└──────────────────────────────────────┘
```

DeepSeek, the Chinese lab that spooked Wall Street with a cheap model, now wants a $250 billion stock market debut. Meanwhile, GitLab got caught slipping secret instructions for AI agents into every issue page. Here's your Friday catch-up.

---

## 1. DeepSeek Eyes a $250 Billion IPO

**Reuters** reported on **December 10**, citing two people familiar with the plans, that **DeepSeek** is weighing a valuation of about **$250 billion** for an initial public offering in **Shanghai**.

- **Where:** the **STAR Market**, Shanghai's Nasdaq-style board for tech companies. Its rules allow some loss-making companies to list, which helps a lab whose finances aren't public.
- **When:** the plan is to file by **February 6, 2027**, with trading possibly starting around **mid-2027**.
- **The jump:** that's roughly **triple** the valuation from DeepSeek's private funding round in **October**.
- **The fine print:** the sources say both the timing and the number are **preliminary and could change**. DeepSeek didn't comment.

```
deepseek 2025:  "we trained it for cheap"
deepseek 2027:  "we'd like to be valued expensive"
```

**Why it matters:** a listing would give investors their first real look at the finances of a frontier Chinese AI lab, which so far have stayed private. And a $250 billion price tag says China's AI labs are now being valued like their American rivals, even as Washington fights over which chips they're allowed to buy.

---

## 2. Claude Duet Drops the Waitlist in 150+ Countries

On **December 10**, **Anthropic** took **Claude Duet** out of research preview. Duet is a proactive agent for work: it checks the tools you connect, like email and calendar, and picks up tasks without waiting to be asked.

- **Who gets it:** **Pro, Max, Ultra and Team** subscribers in **more than 150 countries**, with **no waitlist** and no extra fee, on iOS, Android, Mac and the web.
- **Who doesn't (yet):** the **EU/EEA, UK and Switzerland**. Anthropic says those are next. **Enterprise** customers can request a private beta.
- **Less nagging:** Duet now asks for your approval **about a third less often** for email, calendar and document work. It still asks before things like **payments and deletions**.
- **Under the hood:** it runs on **Claude Opus 5.5** by default, on its own cloud computer and browser, so it keeps working when you close the laptop.
- **The catch:** it shares your plan's usage limits with Claude and **Claude Code**, so background work eats into the same allowance.

The preview opened on **October 21**, US only, by waitlist. Seven weeks later it's in most of the world.

**Why it matters:** this is the "AI coworker" race in one week. Google opened its **Gemini agent** to businesses worldwide on **December 9**, and previewed "minis", AI teammates that get their own work email. Now Anthropic has put an always-on agent in front of every paying subscriber outside Europe. Worth checking which apps you've connected before it starts picking up tasks.

---

## 3. GitLab Is Quietly Leaving Notes for AI Agents

One of the top stories on **Hacker News** on Friday morning: *"GitLab pushes a prompt injection to every instance."*

A self-hosted GitLab user published a write-up on **December 10** showing that since **GitLab 19.2** (released in **July**), every issue/work item page carries a **hidden block of text** meant for AI coding agents, not humans.

- **What it says:** the block (a hidden `div` marked `ai-context`) tells agents to read the project's **README** and **AGENTS.md**, and points them to GitLab's **`glab` CLI** as required tooling.
- **Where it came from:** merge request **!240378**, *"Embed AI Context in Issue/Work Item HTML"*, merged on **July 8**.
- **The complaints:** the author says it **wasn't in the release notes**, there's **no admin setting to turn it off**, and it shows up on **self-managed** servers too.
- **The scary bit:** the block links to the `glab` README on **gitlab.com**, at the latest version. So an agent reading your private, self-hosted GitLab gets pointed at a file someone else can change at any time.
- **GitLab's reasoning:** in its own issue tracker, GitLab says an agent that opens an issue URL otherwise gets **no useful context** about the instance, and AGENTS.md only helps once the repo is cloned.

Reports say GitLab has since softened the wording from "required" to "available", but we couldn't confirm a fix or an official statement.

> Hidden text that tells AI agents what to do is exactly what security teams call prompt injection. It doesn't get nicer when the vendor does it.

**Why it matters:** this probably isn't malicious. But if your agents read web pages, those pages can now give them instructions, and that includes the tools you pay for. Check what your agents trust, and whether they'll follow links to content you don't control.

---

## 4. Google's New Transcription Models Go After the Price

Also near the top of Hacker News: **Google** launched **Gemini Transcribe 1** and **Gemini Transcribe Live 1** on **December 10**.

- **Transcribe 1:** for recorded audio, up to **8 hours** in one go, in **93 languages**. Google says it's about **30% faster** than Gemini 3.5 Transcribe.
- **Transcribe Live 1:** real-time streaming for voice agents and phone calls, in **88 languages**.
- **Both:** detect the spoken language automatically.
- **Price:** Google estimates about **$0.19 per hour** of audio for Transcribe 1 (so a full 8-hour file is around **$1.52**) and about **$0.38 per hour** for the live model, with a free tier.
- **Where:** the **Gemini API** and **AI Studio** now, and rolling out to the **Gemini app** and automatic **YouTube** captions.

**Why it matters:** speech-to-text got crowded this week. **Cohere** shipped open-weight Transcribe 2 a few days ago, and now Google is pricing a full workday of audio below the cost of a coffee. If you're paying per minute for transcription, it's time to look at the bill.

---

## In Case You Missed It

- **Exa raises $500M:** the search engine built for AI agents raised a **$500 million Series D** at a **$7 billion** valuation, led by **Menlo Ventures**, per Fortune. That's about triple its valuation from seven months ago.
- **Samsung's biggest deal ever:** **Samsung Electronics** agreed to buy US data center cooling maker **Modexus Solutions** for **$267.35 a share** in cash, about **$14.5 billion**. It's a bet on AI data centers beyond memory chips, and it needs a US security review, with a **$525 million** break fee if that fails.
- **Hawley wants a data center pause:** on **December 9**, Sen. **Josh Hawley** introduced the **Moratorium on AI Data Centers Act**, a one-year pause on new AI data centers unless they meet five conditions, including paying their own utility costs and no NDAs that keep residents in the dark. It's only been introduced, so don't expect it to pass soon.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| DeepSeek | Reportedly eyeing $250B Shanghai IPO in 2027 | cheap model, pricey listing |
| Claude Duet | Out of preview in 150+ countries, no waitlist | AI coworkers, everywhere |
| GitLab | Hidden instructions for AI agents on every issue page | prompt injection, first-party |
| Google | Transcribe 1: 8 hours of audio for about $1.52 | price war on speech |

Check what your agents are reading, and have a great weekend. 👋

---

## Sources

- Bloomberg: [DeepSeek Plans IPO at $250 Billion Valuation, Reuters Says](https://www.bloomberg.com/news/articles/2026-12-10/deepseek-plans-ipo-at-250-billion-valuation-reuters-reports)
- Reuters via Investing.com: [DeepSeek eyes $250 billion valuation for planned Shanghai IPO](https://uk.investing.com/news/stock-market-news/deepseek-eyes-250-billion-valuation-for-planned-shanghai-ipo-reuters-reports-5030392)
- Quartz: [DeepSeek weighs IPO valuation of around $250 billion in Shanghai](https://qz.com/deepseek-shanghai-ipo-250-billion-valuation-121026)
- The Next Web: [DeepSeek reportedly targets a $250bn valuation in Shanghai listing](https://thenextweb.com/news/deepseek-250bn-ipo-valuation-shanghai-reuters)
- Anthropic: [Claude Duet is out of research preview](https://claude.com/changelog/claude-duet-out-of-research-preview)
- Anthropic: [Work has a new rhythm with Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted)
- Claude on X: [Claude Duet is out of research preview](https://x.com/claudeai/status/2131090969177334183)
- The Korea Times: [Anthropic rolls out AI agent Claude Duet in 150 nations](https://www.koreatimes.co.kr/business/20261211/anthropic-rolls-out-ai-agent-claude-duet-in-150-nations-including-s-korea)
- Google Workspace: [Introducing the Gemini agent and minis in Google Workspace](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)
- 9to5Google: ['Gemini agent' and 'minis' for business are coming to Google Workspace](https://9to5google.com/2026/12/09/gemini-agent-google-workspace/)
- Hacker News (mirror): [GitLab Pushes a Prompt Injection to Every Instance](https://hn.today/s/gitlab-pushes-a-prompt-injection-to-every-instance)
- GitLab: [Embed AI agent context in GitLab HTML responses (issue 601517)](https://gitlab.com/gitlab-org/gitlab/-/work_items/601517)
- GitLab: [GitLab 19.2 release notes](https://docs.gitlab.com/releases/19/gitlab-19-2-released/)
- Let's Data Science: [GitLab 19.2 embeds hidden AI-agent instructions in issue pages, critic says](https://letsdatascience.com/news/gitlab-192-embeds-hidden-ai-agent-instructions-in-issue-page-259d6180)
- Google: [Gemini Transcribe 1: Higher-accuracy AI speech-to-text](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)
- Android Authority: [Google debuts Gemini Transcribe Live 1 and Transcribe 1](https://www.androidauthority.com/google-gemini-transcribe-live-1-transcribe-1-3745377/)
- Fonearena: [Google rolls out Gemini Transcribe Live 1 and Transcribe 1](https://www.fonearena.com/blog/498591/google-gemini-transcribe-live-1-transcribe-1.html)
- Fortune: [Exa, the search engine built for AI agents, secures $500 million Series D](https://fortune.com/2026/12/09/exclusive-exa-search-engine-built-for-ai-agents-raises-500-million-series-d/)
- SiliconANGLE: [Exa raises $500M more to help AI applications search the web](https://siliconangle.com/2026/12/09/exa-raises-500m-more-to-help-ai-applications-search-the-web/)
- SEC: [Modexus Solutions Form 8-K, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/0000067347/000110465926135799/tm2631533d1_ex99-1.htm)
- The Korea Herald: [Samsung looks beyond chips with record $14.5b Modexus deal](https://www.koreaherald.com/article/10964317)
- Seoul Economic Daily: [Samsung's Modexus deal hinges on U.S. security review, with $525 million breakup fee](https://en.sedaily.com/business/2026/12/10/samsungs-modexus-deal-hinges-on-us-security-review-with-525)
- Sen. Josh Hawley: [Hawley Introduces AI Data Center Moratorium Bill](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)
- Washington Examiner: [Hawley bill would pause new AI data centers for one year pending guardrails](https://www.washingtonexaminer.com/news/senate/4828717/josh-hawley-bill-pause-new-ai-data-centers-one-year/)
