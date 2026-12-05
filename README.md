# SAR Duty Help

Help pages for [SAR Duty](https://sarduty.com), to live at help.sarduty.com.

## Write a page

Add a Markdown file to `content/start/` or `content/questions/`. It shows on the home
page, in the side navigation and in search. [AGENTS.md](AGENTS.md) has the front matter
and the writing rules.

## Develop

```sh
brew install mise
mise install       # Hugo, Node, cspell, markdownlint, lychee
mise run dev       # https://sh.dev.gshaw.ca with live reload
mise run check     # build, spell check, Markdown lint, internal links
```

## Powered By

- Build System: [Hugo](https://gohugo.io), with its own layouts and no theme
- Look: SAR Duty's design tokens and [IBM Plex](https://github.com/IBM/plex)
- Screenshots: [redline](https://github.com/gshaw/redline)
