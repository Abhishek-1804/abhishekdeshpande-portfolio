# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Hugo (v0.158.0+, pinned to 0.171.0 in mise.toml) using the PaperMod theme as a git submodule. The site is deployed to Cloudflare Workers (static assets) by Cloudflare's Git integration and is accessible at https://abhishekdp.com.

## Development Commands

### Local Development
```bash
# Start the development server (usually at http://localhost:1313/)
hugo server

# Build the site (output goes to ./public/)
hugo

# Build with minification and garbage collection (production-like build)
hugo --gc --minify
```

### Content Management
```bash
# Create a new blog post (starts from archetypes/posts.md: ASCII art block, tags, draft: true)
hugo new content posts/post-name.md

# Add a Side Quests project: a new file in content/side-quests/ (copy chess-rs.md)
```

### Theme Management
```bash
# Clone the repository with theme submodule
git clone --recurse-submodules https://github.com/abhishekdeshpande/abhishekdeshpande_portfolio.git

# If already cloned without submodules, initialize them
git submodule update --init --recursive

# Update PaperMod theme to latest version
git submodule update --remote --merge
```

## Architecture

### Directory Structure

- **content/**: All markdown content organized by section
  - **posts/**: Newsletter (Tech Musings, menu label "Newsletter", URL /posts/), the daily tech-news posts that Buttondown emails out
  - **blogs/**: Blogs, the longer evergreen write-ups (guides, deep dives), kept apart from the daily news in posts/. Its menu entry (weight 3) is in `content/blogs/_index.md`. New entries start from archetypes/blogs.md (`hugo new content blogs/post-name.md`). Guides moved here from posts/ carry `aliases:` so their old /posts/ URLs redirect
  - **about/**: About Me page at /about/. Work, projects, open source, skills, education and contact links live in its front matter; the body is the intro
  - **side-quests/**: Side Quests, things built for fun. One file per project; its details (tagline, status, stats, features, links, optional chessboard) live in front matter and render on the section page only (`build.render: never`)
  - **archives.md**: Archive listing page
  - **search.md**: Search functionality page

- **static/**: Static assets served directly
  - **me-animated.png**: Profile image (also the link-preview image for the home and About pages)
  - **og/tech-musings.png**: Link-preview card for the Newsletter list page (set in content/posts/_index.md); individual posts get their own card (see Link-preview cards below)
  - **posts/**: Assets for blog posts (images, diagrams, etc.)
  - **icons/**: Site icons
  - **favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, safari-pinned-tab.svg**: Tab icons (amber "AD" monogram), at the theme's default names so hugo.yaml needs no `assets` settings

- **layouts/**: Custom template overrides for PaperMod theme

- **themes/PaperMod/**: Git submodule for the PaperMod theme

- **public/**: Generated static site (git-ignored, created by Hugo build)

- **resources/**: Hugo's cache directory

### Configuration (hugo.yaml)

Key configuration aspects:
- **Base URL**: abhishekdp.com
- **Theme**: PaperMod (submodule)
- **Profile Mode**: Enabled with no buttons (visitors use the top menu); `params.resume` holds the resume link
- **Features**: Search (uses Fuse.js), RSS, reading time, share buttons, code copy, TOC
- **Analytics**: Cloudflare Web Analytics, added automatically by Cloudflare (the domain is proxied through it); there is no analytics code in the site
- **Output Formats**: HTML, RSS, and JSON (for search functionality)

### Custom Implementations

**Newsletter (Buttondown)**: A signup box appears under every blog post (only the `posts` section):
1. `layouts/_partials/extend_post_content.html` - PaperMod's hook after the post body; includes the newsletter partial when the `buttondown` param is set
2. `layouts/_partials/newsletter.html` - The signup form, posting to Buttondown with the `buttondown` username from hugo.yaml
3. `assets/css/extended/newsletter.css` - Its styling (uses the theme's colour variables, so it follows light/dark)

Buttondown emails subscribers from the blog feed at `/posts/index.xml` (RSS-to-email, set up in Buttondown's settings).

**Side Quests page**: A custom section layout, not the theme's card list:
1. `layouts/side-quests/section.html` - Each project as a full-width "quest" entry, newest first
2. `layouts/_partials/side-quests/board.html` - Draws a chessboard from a FEN (`board:` in front matter), animating the last move
3. `assets/css/extended/side-quests.css` - Its styling; a project's `accent` front matter sets its highlight colour

**Newsletter and Blogs list pages**: Custom section layouts sharing partials in `layouts/_partials/writing/`:
1. `layouts/posts/section.html` - Latest issue as a featured card, then earlier issues grouped by month; issues are numbered in date order
2. `layouts/blogs/section.html` - Posts as cards
3. `layouts/_partials/writing/` - `header.html` (title, description, Subscribe/RSS, then the section's `_index.md` body as written), `intro.html` (a post's first paragraph, skipping the ASCII art), `art.html` (a post's ASCII art, shown with each entry), `tags.html`, `pagination.html`
4. `assets/css/extended/writing.css` - Their styling (theme colour variables, same amber accent as Side Quests)

`mainSections` in hugo.yaml is `["posts", "blogs"]`, so Archives lists both.

**Link-preview cards**: Every page in posts/ and blogs/ gets its own og:image/twitter:image, drawn at build time (no outside service):
1. `layouts/_partials/og-card.html` - Draws the header, a shell prompt, the title (auto-sized and wrapped, up to 4 lines) and date/reading time onto `assets/og/card-base.png` with `images.Text`; published as `/og/<section>/<file>.png`
2. `assets/og/card-base.png` - The empty terminal-window card (same look as static/og/tech-musings.png); `assets/og/fonts/` - JetBrains Mono (OFL), subset to Latin characters, so emoji in titles are dropped
3. `layouts/_partials/templates/_funcs/get-page-images.html` - Copy of PaperMod's image picker that returns the card for posts/blogs pages; `layouts/_partials/_funcs/get-page-images.html` points Hugo's built-in copy (used by opengraph.html) at it. Re-check this copy when updating PaperMod
Other pages keep their images (profile photo, or the section's `images`).

**About Me page**: A custom layout, not the theme's single page:
1. `layouts/about/single.html` - Hero (photo, current role, intro, Resume button from `params.resume` in hugo.yaml), work timeline, project cards, skills, education, contact
2. `assets/css/extended/about.css` - Its styling (theme colour variables, same amber accent as Side Quests)

**Contact form** (/contact/, linked as "Message me" on the About page, not in the menu):
1. `content/contact/index.md` + `layouts/contact/single.html` - The form (name, email, message, a hidden honeypot field, the Turnstile widget) and a small script that posts it with fetch; without JavaScript the form still posts and the Worker redirects back with `?sent=1` or `?error=`
2. `worker/index.js` - The only server code on the site. Handles `POST /api/contact`: checks fields, verifies the Turnstile token (secret `TURNSTILE_SECRET`, a Worker secret in the dashboard), then emails the message through the Email Service binding `EMAIL` to `CONTACT_TO`, from `CONTACT_FROM`, with Reply-To set to the visitor
3. `assets/css/extended/contact.css` - Its styling
4. Cloudflare setup outside the repo: the Turnstile widget "abhishekdp.com contact form" (site key in hugo.yaml `turnstileSiteKey`; domains abhishekdp.com and abhidp55.workers.dev), Email Routing on abhishekdp.com (MX/TXT records), and abhidp55@gmail.com as a verified destination address, which keeps sending free on the Workers Free plan
5. Preview builds have no `TURNSTILE_SECRET`, so a preview's form shows "spam check failed" instead of sending

**Menu Structure**: Main navigation defined in hugo.yaml in this order: Home (1), About Me (2), Blogs (3, defined in `content/blogs/_index.md`), Side Quests (4, defined in `content/side-quests/_index.md`), Newsletter (5), Archives (6) and Search (7). Newsletter is only a label: the section stays at /posts/, which Buttondown's feed depends on.

## Deployment

The site is hosted on Cloudflare Workers as static assets, deployed by Workers Builds (Cloudflare's Git integration):
- **Config**: `wrangler.jsonc` - Worker name (must match the dashboard project), the contact-form Worker (`main`), assets directory `./public` with `run_worker_first: ["/api/*"]` (everything else is served as free static files and skips the Worker), the 404 page, the contact form's vars and `send_email` binding (repeated in `previews`), and the custom domains `abhishekdp.com` and `www.abhishekdp.com`
- **Previews**: `wrangler.jsonc` needs its `previews` block, or branch preview builds fail; previews don't inherit top-level vars or bindings, so those are repeated there. A branch `foo` previews at `https://foo-abhishekdeshpande-portfolio.abhidp55.workers.dev`
- **Security headers**: `static/_headers` (copied to `public/_headers`, applied by Cloudflare). If the site starts loading anything from a new outside host (a script, embed, image or form target), add it to the Content-Security-Policy there or the browser will block it
- **www redirect**: a Cloudflare Redirect Rule on the zone (dashboard → abhishekdp.com → Rules) sends `www.abhishekdp.com` to `https://abhishekdp.com` with a 301; it is not in the repo
- **Build settings**: in the Cloudflare dashboard, not the repo (Worker `abhishekdeshpande-portfolio` → Settings → Build)
  - Build command: `git submodule update --init --recursive && hugo --gc --minify`
  - Deploy command: `npx wrangler deploy`
  - Build variable `HUGO_VERSION` = 0.171.0
- **Trigger**: Pushes to `main` deploy to production; other branches get a preview URL
- **Test URL**: https://abhishekdeshpande-portfolio.abhidp55.workers.dev

**Important**: When upgrading Hugo locally (`mise.toml`), update the `HUGO_VERSION` build variable in Cloudflare to match.

## Content Guidelines

### Blog Post Naming Convention
Blog post files should use descriptive, concise names that reflect their content:
- Good: `nix-package-manager.md`, `docker-essentials.md`, `regex-guide.md`
- Avoid: `first.md`, `second.md`, `post1.md`

### Blog Post Frontmatter
Posts in `content/posts/` should include:
```yaml
---
title: "Post Title"
date: YYYY-MM-DDTHH:MM:SS-07:00
draft: false
tags: ["tag1", "tag2"]
---
```

**Note**: Cover images are NOT used in this blog. The `cover:` field should be omitted from frontmatter.

### ASCII Art Convention
Each blog post should include relevant ASCII art immediately after the frontmatter (after the `---`) and before the introduction text. The ASCII art should:
- Be visually appealing and appropriately sized
- Be relevant to the blog post topic
- Be placed in a markdown code block with no language specified (just triple backticks)
- Include a tagline or caption that captures the essence of the post

Example:
```markdown
---
title: "My Blog Post"
date: 2025-12-02T10:00:00-07:00
draft: false
tags: ["example"]
---

\```
    ┌─────────────────────────────────┐
    │  ASCII art here                 │
    │  Tagline here                   │
    └─────────────────────────────────┘
\```

## Introduction
...
```

### Theme Customization

To override PaperMod theme templates:
1. Copy the template from `themes/PaperMod/layouts/` to `layouts/`
2. Maintain the same directory structure
3. Modify as needed - Hugo will use the local version over the theme version

Avoid modifying files directly in `themes/PaperMod/` as it's a git submodule and changes will be lost on updates.

Prefer PaperMod's hook partials (`layouts/_partials/extend_head.html`, `extend_footer.html`) over copying whole templates such as `baseof.html`: a copied template shadows the theme's version, so theme updates never reach it and it can break when the theme renames partials.
