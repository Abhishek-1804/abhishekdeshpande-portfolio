---
title: "Anthropic Tops $2T, ChatGPT Gets Eyes, an 'AI Chernobyl' Warning"
date: 2026-12-19T01:00:00-07:00
draft: false
tags: ["tech news", "anthropic", "google", "gemini", "openai", "chatgpt", "meta", "ai safety", "privacy", "ai"]
---

```
┌──────────────────────────────────────┐
│  $ ./saturday --brief                │
│                                      │
│  anthropic . $2T, then the brakes    │
│  deepmind .. "ai chernobyl" warning  │
│  gemini .... opus-level, 1/3 cost    │
│  chatgpt ... now it can see you      │
│  meta ...... your chats, your ads    │
│                                      │
│  rally it, brake it, cut it, see it  │
└──────────────────────────────────────┘
```

Anthropic closed above $2 trillion for the first time on Friday, the same day it said its next top Claude model will be blocked from helping with research on pretraining new AI models. Meanwhile, a Google DeepMind safety lead quit warning of an "AI Chernobyl", Google's new Gemini tied Claude Opus on a top leaderboard at a third of the cost, ChatGPT can now see through your camera, and Meta wants your AI chats for its ads.

---

## 1. Anthropic Hits $2 Trillion, Then Taps the Brakes

On **Friday, December 18**, **Anthropic** shares (ticker **ANT**) jumped **12.78%** to a record close of **$155.07**. That lifted its market value above **$2 trillion** for the first time, about **$2.07 trillion** by CNBC's count.

- **The streak:** it was the stock's **sixth** straight gain.
- **What's next:** Anthropic joins the **Nasdaq-100** before the market opens on **Monday, December 21**. JPMorgan expects index funds to buy billions of dollars of its shares.

The same day, co-founder **Sam McCandlish**, Anthropic's Responsible Scaling Officer, posted ["Expanding our safeguards on AI research"](https://www.anthropic.com/news/expanding-safeguards-ai-research). In short: Anthropic wants to limit how much Claude speeds up AI research.

- **The block:** starting with its **next Opus model**, Claude won't help with **LLM pretraining research**: pretraining data, tokenizers, model architectures, optimizers and scaling, for models of any size.
- **How it works:** the blocks will be visible. In Anthropic's apps, blocked work falls back to an **earlier Claude model** automatically; API developers can opt in to the same fallback.
- **What's still allowed:** most reinforcement learning and kernel work, for now. Anthropic says more blocks may come later, possibly including RL.
- **Slowing itself down:** Anthropic says it delayed its own next major pretraining run by **at least six weeks**, mainly to improve model-weight security and alignment. It's also testing a **two-week** wait before using its next frontier models for capabilities work.
- **The catch:** Anthropic admits the blocks won't be perfect and will flag some legitimate research. Reports note its internal research models are exempt.
- **The ask:** Anthropic says these steps are voluntary, and it wants laws giving every frontier lab waiting periods of "perhaps 60–90 days", plus government power to block training runs or model releases.

```
wall street: "$2 trillion!"
anthropic:   "great. now let's slow down."
```

**Why it matters:** labs are using their own AI to build the next AI faster, and that's the loop safety people worry about most. If you do ML research on Claude, check the fallback setting before the next Opus ships.

---

## 2. A DeepMind Safety Lead Quits, Warning of an "AI Chernobyl"

**Neel Nanda**, who led **Google DeepMind's** mechanistic interpretability team (the people trying to see inside AI models), has resigned and joined **METR**, a nonprofit that tests how risky frontier AI models are. He explained why in a **Guardian** opinion piece on **Friday, December 18**.

- **The message:** *"We urgently need to slow the pace of AI development."* He blames the race between tech companies for squeezing out safety work, and wants governments to set the pace.
- **The warning:** the bigger danger, he says, is that labs cause an **"AI Chernobyl"**, a big, dramatic incident that turns the public and regulators against AI.
- **What he's not saying:** he says he isn't a whistleblower and isn't leaving over any "substantial secret harm" at Google. He wants AI development **slowed down**, not stopped for good.
- **Google's response:** it declined to comment.
- **The pattern:** The Week calls it the second high-profile Google departure over AI safety, after senior software engineer **Jeff Klingner**.

```
researcher: "we're moving too fast"
industry:   *ships three models before lunch*
```

**Why it matters:** interpretability is one of the few ways to check what a model is actually doing. When one of its best-known researchers leaves a top lab to work on outside testing instead, that says something about where he thinks the work matters most.

---

## 3. Gemini Helium Ties Claude Opus at a Third of the Cost

Also on **Friday, December 18**, **Google** announced **Gemini Helium**, a faster, cheaper model that replaces **Gemini 4 Hydrogen**, which launched only about a month ago.

- **The score:** on **Artificial Analysis's** Intelligence Index, Helium at its highest thinking setting scores **55**, level with **Claude Opus 5.5**, at about **32%** of Opus's cost per task (**$3.80** vs **$11.99**). Hydrogen scored **50**.
- **The efficiency pitch:** Google says that at its default setting, Helium matches Hydrogen's top score with **over 40% fewer** output tokens, and cuts the cost of some coding tasks by up to **30%**.
- **The price:** unchanged from Hydrogen, at **$1.50** per million input tokens and **$7.50** per million output tokens.
- **Built for:** "high-volume workloads, parallel subagents, and complex everyday tasks."
- **Where:** the Gemini API, AI Studio and Antigravity now. In the Gemini app it's rolling out to AI Pro and Ultra subscribers; free users get it through Auto model selection.
- **The name:** Google dropped the "4", to keep names simple.

```
hydrogen: launched last month
helium:   "hi, i'm lighter"
```

**Why it matters:** top-tier scores keep getting cheaper, fast. If you run lots of agents or subagents, a model that's about as smart for a third of the price changes your bill more than any new benchmark record.

---

## 4. ChatGPT Can See You Now

On **Friday, December 18**, **OpenAI** released **GPT-Live-1.2**, a voice model that listens, talks and now **watches** at the same time, through your camera or your shared screen.

- **What's new:** it takes in speech and video frames continuously, decides when to speak, and hands harder reasoning to OpenAI's bigger models.
- **Who gets it:** it's the default voice for **Plus, Pro, Business and Enterprise**. **Free** and **Go** users get **GPT-Live-1.2 Quip**, a lighter, audio-only model.
- **Where:** live video and screen sharing are rolling out in the **iOS and Android** apps. It also powers voice in **Codex** and calls with **Dots**.
- **For developers:** it's in the API at **$0.05 a minute** for audio and **$0.07 a minute** with video, with the backend model and tool use billed separately.
- **The fine print:** OpenAI warns it may miss quick movements, misread small text, or claim you finished a step you actually skipped.

On the same day, **Thinking Machines Lab** opened a limited preview of **Inkling Interaction**, its own real-time model that listens, watches and talks while running tools in the background. The free web demo is open to **US** users aged 18 and up, for up to **six minutes** a session.

```
chatgpt: "great job on step 3!"
you:     "i skipped step 3."
```

**Why it matters:** voice assistants are turning into live video calls with an AI that can see what you see. That's handy for fixing a router, but it also means more of your home and screen goes to a server. Know when the camera's on.

---

## 5. Meta Wants Your AI Chats for Its Ads

Late on **Friday, December 18**, **Axios** reported that **Meta** is adding a feature called **Interests** to **Muse**, its AI agent. It shares a summary of your interests and shopping preferences with **Facebook** and **Instagram**.

- **The default:** it's **on** for new Muse users who have other profiles in their Meta account. Existing users have to opt in.
- **The controls:** you can see and edit what's shared, and Meta says sensitive details like political beliefs and sexual orientation are filtered out.
- **The catch:** it also draws on chats you had with Muse **before** you turned it on, and switching it off only stops **future** sharing.
- **The quiet part:** Meta committed to keeping it optional, but wouldn't promise that people who don't share will always get the same features, pricing or usage limits.

The same day, Meta released **Muse Glimmer 1.5**, a **30-billion-parameter** open-weight model under **Apache 2.0** that it says is competitive with **Claude Haiku 5.5**. It runs on a single consumer GPU or a 32GB Mac, and Artificial Analysis rates it the highest-scoring open-weight model under 40B parameters. Meta also open-sourced **muse-inference**, an engine for running it locally.

```
you:       "help me plan a ski trip"
muse:      "sure!"
instagram: "have you considered skis?"
```

**Why it matters:** this is how Meta pays for free AI: what you tell the assistant can now shape your ads. If you use Muse, check the Interests setting before you start your next chat.

---

## In Case You Missed It

- **DOJ wanted a word with Commerce's export chief:** in an exclusive on **December 18**, Reuters reported that Justice Department lawyers tried months ago to question **Jeffrey Kessler**, the Commerce official in charge of export controls, about his role in a suspected Nvidia chip smuggling case, and that he declined to answer, according to sources. An administration official said the first approach came "outside of normal channels" and that a meeting happened later. Sen. **Mark Warner** called it "troubling" and wants Kessler to testify.
- **$100 million for Claude's biology ideas:** on **December 17**, Anthropic launched **Claude Conjectures**, a public catalog of several hundred biology hypotheses that teams of Claude agents found in public genome and protein data. Outside labs can get **$120,000** in cash plus **$100,000** in Claude credits to test one, up to **$100 million** in total, and must publish results even if the idea fails. The ideas are leads, not lab-tested findings.
- **Micron's record, then a drop:** on **December 17**, **Micron** reported record quarterly revenue of **$63.6 billion**, up **366%** from a year earlier, and forecast about **$68 billion** for next quarter. The stock still fell in after-hours trading, as investors focused on rising costs.

---

## TL;DR

| Story | What happened | Vibe |
|---|---|---|
| Anthropic | Tops $2T; next Opus won't help with pretraining research | floor it, then brake |
| Neel Nanda | Quits DeepMind for METR, warns of an "AI Chernobyl" | slow down |
| Gemini Helium | Matches Opus 5.5 on Artificial Analysis at ~1/3 the cost | lighter than air |
| GPT-Live-1.2 | ChatGPT voice gets live video and screen sharing | i can see you |
| Meta Muse | AI chats feed Facebook and Instagram; Glimmer 1.5 goes open | you're the product |

Check your Muse settings, and have a great weekend. 👋

---

## Sources

- CNBC: [Anthropic soars 12% to close above $2 trillion market cap for the first time](https://www.cnbc.com/2026/12/18/anthropic-stock-ipo-market-cap.html)
- The Defiant: [Anthropic Shares Jump 12.78% to Close at Record $155.07](https://thedefiant.io/frontier/markets/anthropic-shares-jump-12-78-to-close-at-record-155-07)
- Business Today: [Anthropic tops $2 trillion valuation ahead of Nasdaq 100 debut](https://www.businesstoday.in/markets/story/anthropic-tops-2-trillion-valuation-ahead-of-nasdaq-100-debut-overtakes-meta-tsmc-574486-2026-12-19)
- Anthropic: [Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- Sam McCandlish on X: [We're expanding our safeguards on the use of Claude for AI research](https://x.com/Sam_McCandlish/status/2134118897267728668)
- MLQ: [Anthropic will block LLM pretraining research on its next Claude Opus](https://mlq.ai/news/anthropic-will-block-llm-pretraining-research-on-its-next-claude-opus/)
- IBTimes: [Top Google DeepMind Researcher Resigns With Warning of an 'AI Chernobyl'](https://www.ibtimes.com/google-deepmind-researcher-warns-ai-chernobyl-3811094)
- The Week: ['AI is going too fast': Neel Nanda, second high-profile Google researcher quits over AI safety concerns](https://theweek.in/news/sci-tech/2026/12/19/ai-is-going-too-fast-neel-nanda-second-high-profile-google-researcher-quits-over-ai-safety-concerns.html)
- The Statesman: [Google DeepMind researcher Neel Nanda resigns, warns of potential 'AI Chernobyl'](https://www.thestatesman.com/technology/google-deepmind-researcher-neel-nanda-resigns-warns-of-potential-ai-chernobyl-1503676237.html)
- 9to5Google: [Google announces 'Gemini Helium' to replace one-month-old Hydrogen](https://9to5google.com/2026/12/18/gemini-helium/)
- CNBC: [Google launches Gemini Helium AI model that can cut coding costs](https://www.cnbc.com/2026/12/18/google-gemini-helium-ai-model.html)
- Quartz: [Google releases Gemini Helium to cut coding costs by up to 30%](https://qz.com/google-gemini-helium-coding-costs-ai-model-121826)
- Artificial Analysis on X: [Google's new Gemini Helium matches Claude Opus 5.5 on the Intelligence Index at about a third of its Cost per Task](https://x.com/ArtificialAnlys/status/2133972228161327373)
- OpenAI: [GPT-Live-1.2 model page](https://developers.openai.com/api/docs/models/gpt-live-1.2)
- The Next Web: [OpenAI's GPT-Live-1.2 lets ChatGPT see through your camera as it talks](https://thenextweb.com/news/gpt-live-1-2-chatgpt-live-video-screen-sharing)
- Android Headlines: [OpenAI Launches GPT-Live-1.2 to Bring Live Video and Screen Sharing to ChatGPT Voice](https://www.androidheadlines.com/2026/12/openai-gpt-live-1-2-chatgpt-live-video-voice.html)
- Dataconomy: [Thinking Machines Opens Limited Preview Of Real-time AI Model](https://dataconomy.com/2026/12/18/thinking-machines-opens-limited-preview-of-real-time-ai/)
- The Next Web: [Thinking Machines opens Inkling Interaction, its real-time AI, to US users](https://thenextweb.com/news/inkling-interaction-thinking-machines-real-time-ai)
- Axios: [Meta's AI ambitions circle back to advertising](https://www.axios.com/2026/12/19/meta-muse-ai-ad-targeting-privacy)
- MacRumors: [Meta to Use Muse AI Chats for Facebook and Instagram Ads](https://www.macrumors.com/2026/12/18/meta-muse-chats-ad-targeting/)
- The New Stack: [Meta's Muse Glimmer 1.5 lets you run a Haiku-level coding model locally on your Mac](https://thenewstack.io/meta-muse-glimmer-1-5-local/)
- Artificial Analysis: [Muse Glimmer 1.5 is the highest scoring open weights model under 40B parameters](https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5)
- US News (Reuters): [Exclusive: US Justice Department Sought to Question Lutnick Lieutenant Over Role in Nvidia Chip Smuggling Probe, Sources Say](https://www.usnews.com/news/world/articles/2026-12-18/exclusive-us-justice-department-sought-to-question-lutnick-lieutenant-over-role-in-nvidia-chip-smuggling-probe-sources-say)
- HuffPost: [DOJ Sought To Question Lutnick Lieutenant Over Role In Nvidia Chip Smuggling Probe, Sources Say](https://www.huffpost.com/entry/doj-sought-to-interview-jeffrey-kessler_n_6b252339e4b0b676eb4bc7b1)
- Anthropic: [Introducing Claude Conjectures](https://www.anthropic.com/conjectures)
- pharmaphorum: [Anthropic puts $100m on offer to test biology 'conjectures'](https://pharmaphorum.com/news/anthropic-puts-100m-offer-test-biology-conjectures)
- Gizmodo: [Anthropic's AI Agents Generate Hundreds of Biology Theories](https://gizmodo.com/anthropic-is-betting-100-million-that-ai-can-rewrite-the-rules-of-biology-2000853869)
- Micron (via Yahoo Finance): [Micron Technology, Inc. Reports Record Results for the First Quarter of Fiscal 2027](https://finance.yahoo.com/technology/articles/micron-technology-inc-reports-record-210100143.html)
- CNBC: [Micron beats on earnings as revenue more than quadruples. Stock still drops](https://www.cnbc.com/2026/12/17/micron-mu-q1-earnings-report-2027.html)
