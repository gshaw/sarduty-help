# Agent Notes

Background for AI agents and writers working in this repo.

## What this is

The help site for [SAR Duty](https://sarduty.com), to live at help.sarduty.com. A Hugo
site with its own layouts and no theme. Its job: a new team succeeds in its first week,
and a team still deciding sees that it will.

The app is a separate repo, [gshaw/sarduty](https://github.com/gshaw/sarduty). Nothing
here needs the app to build.

## Not launched yet

Since 2026-12-04 the site is live at help.sarduty.com so Gerry can review it, and
nothing links to it. Until he says so:

- No link to it from the app, sarduty.com, an email, an issue, or this repo's GitHub
  homepage field.
- `static/_headers` sends `X-Robots-Tag: noindex` on every page.

To launch: delete `static/_headers`, set the repo's homepage, and add the app's links.
Then delete this section.

## Guiding principle

Keep it minimal. A page earns its place by answering a question a team asked. Don't add a
theme, Hugo modules, build steps or JavaScript libraries unless asked.

## Commands

```sh
mise run dev       # https://sh.dev.gshaw.ca, hugo on :4023 with live reload
mise run check     # build + spell + markdownlint + internal links + addresses
mise run brand     # copy the app's tokens and fonts from ../sarduty
mise run deploy    # guard, check, wait for the build, verify
```

Bunter deploys with `mise run deploy`, from a clean `main` or a detached worktree at `origin/main`.

`sh.dev.gshaw.ca` needs a block in `~/.config/devhost/Caddyfile` (dotfiles) before it
answers; 4023 is in sarduty's port block.

**Read the counts, not just the exit code.** lychee prints `N OK`, cspell prints
`Files checked: N`, and the address check prints `Addresses kept: N`. A green run over
zero files checked nothing.

The build runs with `--panicOnWarning`, and the layouts stop it on a page with no
`description` or `lastmod`, a picture that isn't in `assets/shots/`, or a picture with
no alt text.

## Writing a page

One page answers one question. Add a file to a section and it shows in that section's
list, the side navigation and search. Nothing else needs editing.

| Section              | Who reads it                     | What goes there                           |
| -------------------- | -------------------------------- | ----------------------------------------- |
| `content/start/`     | A team admin in their first week | The steps to a first attendance, in order |
| `content/questions/` | A team still deciding            | What teams ask before they sign up        |
| `content/team/`      | A team admin                     | A job they come back to, one per page     |
| `content/members/`   | A member                         | What a team admin forwards to members     |

The home page shows a section's first 3 pages by `weight` and links to the rest, so the
3 lowest weights are the pages most readers need. Get started always shows every step.

```markdown
---
title: What do we need at the door?
description: Any iPad, phone, or laptop with a camera and a web browser.
weight: 2
lastmod: 2026-12-04
keywords: [reader, scanner, kiosk, hardware]
---

## What works

1. Select **Take attendance**.

   ![Take attendance on an iPad, with a green band](door-scan.png)
```

- `title` is the question or the task, in the words a team would use.
- `description` is the answer in a sentence or two. It is the line under the title, the
  text on the home page, the search result, and what a link preview shows.
- `weight` orders the page in its section.
- `lastmod` is the day someone last checked the page against the app. Change it only
  when you have.
- `keywords` are words people search for that the page doesn't use: SAR Duty says
  "take attendance", people type "check in". Search matches them like the title.
- A picture is `![what it shows](name.png)`, on its own line, for
  `assets/shots/name.png`. Indent it three spaces to keep it inside a numbered step.

A new section is a folder with an `_index.md` (`title`, `description`, `weight`). Give it
`steps: true` when its pages are done in order: they are numbered, and each ends with a
button to the next.

### An address never changes

The app, emails, and other people's notes link to these pages. `urls.txt` lists every
address the site has published, and `mise run check` fails when one has no page.

- A new page: add its address to `urls.txt`. The check names it.
- A renamed or moved page: give it `aliases: [/old/address/]` in its front matter, and
  leave the old line in `urls.txt`.
- Never delete a line from `urls.txt`. A page that is gone redirects to the page that
  answers its question now.

### Words

The pages use the app's words, so a reader finds on screen what they read here. Follow
the app's [writing guide](https://github.com/gshaw/sarduty/blob/main/docs/writing.md),
above all its glossary: "team admin", "ID card", "activity", "select", "log in".

- Answer first, then the steps, then what to know.
- Steps are a numbered list, one action each. Name a button or tab in bold, as it reads
  in the app. Seven steps at most: a longer page is two pages, or a sign the app is too
  hard there, and that's worth an issue on the app.
- Bold is for a name in the app and nothing else, except a lead-in that ends its
  sentence (`**A phone.**`). The app's `tools/help-shots/names.py` looks for every other
  bold phrase in the app's own pages, and fails on one it can't find.
- Say what SAR Duty doesn't do. "Take attendance does not work offline" saves a team an
  evening.
- Made-up people and teams only: Coast Range SAR and its cast, as in the screenshots.

## Screenshots

`assets/shots/*.png` are real pages of the app, showing Coast Range SAR, the made-up
team. They are made in the app's repo, by topic, in its `tools/help-shots/`: a dump test
renders the pages, and `shots.json` crops each to the part its step is about. Never edit
one by hand or take one from a real team. To change a picture, change its topic there
and shoot it again:

```sh
tools/help-shots/shoot.sh letters   # in the app's checkout; copies the PNGs here
```

A picture's name starts with its topic (`letters-list.png`), except Get started's, which
came first. The app's `docs/help-site.md` has the rest.

As of 2026-12-04 `tools/help-shots/` is on the app's `help-shots` branch, which isn't
merged or pushed. Until it is, shoot from that branch's checkout.

## The app's look

`assets/css/tokens.css` and `static/fonts/` are the app's own files, copied by
`mise run brand` from a checkout at `../sarduty`. Never edit them here. `assets/css/help.css`
is this site's, and uses the tokens' names (`var(--nav)`, `var(--sp-4)`), never a colour
or a size of its own. Light and dark come with the tokens.

Run `mise run brand` when the app's look changes. That is the day the screenshots need
shooting again too, so both arrive in one PR.

## Layout

- `content/_index.md` is the home page: its `heading`, `lead` and `picture` are the top
  of the page, and its text the last section.
- `layouts/home.html` lists each section's first pages, so the home page never needs a
  link added. `layouts/home.json` builds `/index.json`, which `assets/js/search.js` reads.
- `layouts/_partials/sidenav.html` lists the pages of the section the reader is in, and
  one link to each other section. Never every page.
- `layouts/_partials/search.html` is the search box: in the top bar on every page but the
  home page, which has a bigger one in its hero.
- `layouts/_markup/render-image.html` and `_partials/shot.html` draw a picture: half its
  pixel size at most, linked to the full picture so a phone can zoom.
- `layouts/home.llms.txt` builds `/llms.txt`, the list of pages for agents, and
  `layouts/page.markdown.md` builds each page again as Markdown at `index.md`, with a
  picture's alt text in place of the picture. sarduty.com does the same for its pages.
- `public/` is build output; it's gitignored.

## Deliberate decisions

Each looks like an oversight and isn't.

- **Search is one small script, not Pagefind** (2026-12-04). Hugo writes `/index.json`
  and `search.js` matches word starts. No second build step, and Workers Builds runs
  `hugo` alone. Worth changing past about 100 pages.
- **The look is copied, not linked live from sarduty.com.** A copy needs no CORS header
  on the app's fonts and keeps help styled when the app is down. A change to the app's
  look already means new screenshots here.
- **No sitemap, robots.txt or feed**, as on Gerry's other sites: every page is linked
  from the home page.
- **No "Did this help?" buttons.** They need somewhere to send the answer. Each page
  ends with an email link that names the page.

## Branches, issues and PRs

- Branch names are flat and short: `<issue>-<slug>`.
- Squash-merge only.
