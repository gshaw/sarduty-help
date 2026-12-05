# {{ .Title }}

{{ .Description }}

{{ .RawContent | strings.TrimSpace | replaceRE `!\[([^\]]*)\]\([^)]*\)` "(Picture: $1)" | replaceRE `\]\((/[^)]*)\)` (printf "](%s$1)" (strings.TrimSuffix "/" site.BaseURL)) }}

---

{{ .CurrentSection.Title }}, {{ site.Title }}. Checked {{ .Lastmod.Format "2006-01-02" }}. {{ .Permalink }}
