# the-ivory-tower.app

Static Paper & Ink editorial website for **[The Ivory Tower](https://github.com/janpauldahlke/the-ivory-tower)** — a calm, paper-first document, research & vector-plate studio built zero-fork on DeepSeek Harness (`dsh`).

- **Zero build step** — pure HTML, CSS, and vanilla JavaScript
- **Zero cookies, zero tracking, zero third-party requests** (local editorial font stacks)
- **Bilingual EN / DE** instant switcher (with `?lang=de` / `?lang=en` support)
- **Desktop & Mobile** responsive Paper & Ink layout
- **Ready for Cloudflare Pages or GitHub Pages** (`CNAME` included for `the-ivory-tower.app`)

## Local Preview

```sh
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## Structure

- `index.html`, `styles.css`, `app.js` — single-page editorial landing site
- `CNAME` — custom domain (`the-ivory-tower.app`)
- `assets/videos/` — 45s trailer + 3 1080p walkthroughs (`+faststart` H.264 MP4)
- `assets/posters/` — subtitle-free 1080p poster frames
- `assets/img/` — emblem (`emblem.png`, `favicon.png`, `tower_2.jpeg`)

## License

AGPL-3.0-or-later
