# the-ivory-tower.app

Static Paper & Ink editorial website for **[The Ivory Tower](https://github.com/janpauldahlke/the-ivory-tower)** (`v0.3.0`) — a free, local-first desktop writing studio built zero-fork on DeepSeek Harness (`dsh`).

- **Zero build step** — pure HTML, CSS, and vanilla JavaScript
- **Zero cookies, zero tracking, zero third-party requests** (local editorial font stacks)
- **Split human desk vs. technical architecture** — plain-language landing page (`/`, `/de/`) and dedicated developer/IT architecture page (`/architecture/`)
- **Bilingual EN / DE** instant switcher (with `?lang=de` / `?lang=en` and `/de/` support)
- **Desktop & Mobile** responsive Paper & Ink layout with native mobile fullscreen video support
- **Ready for Cloudflare Pages or GitHub Pages** (`CNAME` included for `the-ivory-tower.app`)

## Local Preview

```sh
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## Structure

- `index.html`, `styles.css`, `app.js` — end-user Paper & Ink landing page
- `de/index.html` — German entry route redirecting cleanly to `/?lang=de`
- `architecture/index.html`, `architecture/arch.js` — dedicated bilingual technical architecture page (11 runtime Studio modules + `dsh-build-tools` + `dsh-cache-pilot@0.2.0`)
- `impressum.html` — German legal notice & privacy policy (§ 5 DDG / GDPR)
- `llms.txt`, `sitemap.xml`, `robots.txt`, `_headers`, `CNAME` — metadata, headers & custom domain (`the-ivory-tower.app`)
- `assets/videos/` — overview trailer + 3 1080p walkthroughs (`+faststart` H.264 MP4)
- `assets/posters/` — subtitle-free 1080p poster frames
- `assets/img/` — emblem (`emblem.png`, `favicon.png`, `tower_2.jpeg`)

## License

AGPL-3.0-or-later
