---
title: "chess-rs"
date: 2026-12-05
tagline: "Chess on your own computer, with the features you'd expect from a chess website."
status: "v0.1.0 · first release coming soon"
stack: ["Rust", "egui", "iroh (P2P)"]
accent: "#d9a441"
repo: "https://github.com/Abhishek-1804/chess-rs"
# Set download to the release page once it's published; until then the button says "Coming soon".
# download: "https://github.com/Abhishek-1804/chess-rs/releases/latest"
platforms: ["Windows", "macOS", "Linux"]

# The board drawn next to the entry: the final position of Morphy's Opera Game (1858).
board:
  fen: "1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17"
  lastMove: ["d1", "d8"]
  check: "e8"
  caption: "Morphy's Opera Game, 1858: 17. Rd8#. chess-rs rates two of White's moves Brilliant."

stats:
  - value: "1300–3000"
    label: "Elo range of the built-in bot"
  - value: "0"
    label: "accounts, servers or ads"
  - value: "3"
    label: "platforms, one download each"

features:
  - glyph: "♞︎"
    text: "Play bots from about 1300 to 3000 Elo, or watch them play each other"
  - glyph: "⇄"
    text: "Play a friend online with a short code: peer to peer, no account"
  - glyph: "!!"
    text: "Game Review: accuracy, Brilliant-to-Blunder move ratings, eval graph"
  - glyph: "▤"
    text: "Every game saved automatically as standard PGN"
  - glyph: "?"
    text: "Hints, undo, flip board, load any position from a FEN"
  - glyph: ">_"
    text: "A command-line tool that reviews your chess.com and lichess games"

note: "Built end to end with an AI coding agent (Claude) and backed by a large test suite."

# Shown only on the Side Quests page; no page of its own.
build:
  render: never
  list: always
---

I wanted the best parts of a chess website without the browser, the account or the ads, so I
built a whole chess app in Rust: its own engine (bitboards, magic move generation, a multi-threaded
search), a native desktop app, and online play that connects two computers directly. Download it,
double-click, play (the first release is coming soon).
