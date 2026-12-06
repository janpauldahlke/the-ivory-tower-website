(() => {
  const I18N = {
    en: {
      pageTitle: "The Ivory Tower — Co-authoring without surrendering authorship",
      skip: "Skip to content",
      "nav.walkthroughs": "Walkthroughs",
      "nav.principles": "How It Works",
      "nav.architecture": "Architecture",
      "nav.download": "Download",
      "nav.cta": "Download",

      "hero.eyebrow": "OPEN-SOURCE CO-AUTHORING STUDIO · MIT · v0.2.6",
      "hero.title": "Co-authoring without surrendering authorship.",
      "hero.lead": "A calm, paper-first document, research & vector-plate studio for teachers, academics, and serious writers — built zero-fork on DeepSeek Harness (<code>dsh</code>).",
      "hero.ctaDownload": "Download Desktop App",
      "hero.ctaTrailer": "Watch 45s Trailer",
      "hero.trust1": "MIT Open Source",
      "hero.trust2": "Local-First (macOS · Linux · Windows)",
      "hero.trust3": "Bring Any Model (BYOK)",
      "hero.trust4": "Zero Student PII & Zero Tracking",

      "trailer.barTitle": "Studio Overview Trailer",
      "trailer.barRight": "Galley · Fundus · Plates · Regisseur",
      "trailer.playOverlay": "Play 45s Trailer",

      "walk.index": "01 — LIVE WALKTHROUGHS",
      "walk.title": "Three real sessions, uncut on the sheet.",
      "walk.lead": "Every demo below is captured directly from the desktop workbench in 1080p — showing live Typst typesetting, verified primary sources, vector plates, and strict peer review.",
      "walk.playOverlay": "Play Walkthrough",
      "walk.t1.title": "Verified Research & Quote Provenance",
      "walk.t1.sub": "Web Mission → Fundus SHA-256 → 3-sheet PDF",
      "walk.t2.title": "Direct on Paper · Math, Plates & Word",
      "walk.t2.sub": "Typst math, SVG plate, Accept & PDF, .DOCX",
      "walk.t3.title": "Strict Peer Review & Margin Notes",
      "walk.t3.sub": "Rawls vs. Nozick, Review Lock & 📌 Notes",

      "prin.index": "02 — HOW IT PROTECTS YOUR WORK",
      "prin.title": "A quiet desk, never a slop factory.",
      "prin.lead": "Standard chat tools treat documents like disposable text streams. The Ivory Tower separates drafting, source verification, visual plates, and editorial sign-off into calm, inspectable steps.",
      "prin.c1.title": "Direct on Paper — Your Hand Stays Locked",
      "prin.c1.body": "Click any block directly on the live A4/Letter Typst sheet to edit prose, tables, or math inside a floating Paper-Card (<code>0 ms</code>, zero AI calls). Anything you author locks to <code>origin: 'human'</code>; AI edits arrive as reviewable proposals with 1-click zero-LLM <strong>Accept &amp; PDF</strong>, plus clean <strong>.DOCX</strong> export.",
      "prin.c2.title": "Cryptographic Quote Provenance",
      "prin.c2.body": "Bounded web research (<code>discover → fetch → verify</code>) feeds a local SQLite FTS5 + SHA-256 vault indexing your <code>.docx</code>, <code>.odt</code>, <code>.pdf</code>, <code>.md</code>, <code>.csv</code>, and images. Primary-source quotes hydrate directly by <code>passageId</code> — catching silent AI paraphrasing or quote drift before you print.",
      "prin.c3.title": "Deterministic Vector Plates & Strict Peer Review",
      "prin.c3.body": "Generate crisp, print-grade SVG timelines, charts, causal flows, and worksheet exercises with zero garbled AI-image text. Switch the posture bar to <strong>Review</strong> (<em>Lektorat</em>) so the agent can attach non-printing <span class=\"pin-tag\">📌 Note</span> margin critiques right onto blocks without touching a single word.",
      "prin.c4.title": "Bring Any Model & Honest Transparency",
      "prin.c4.body": "Run local GPUs via <code>llama.cpp</code> / <code>Ollama</code>, institutional proxies, or OpenRouter/cloud APIs — zero vendor lock-in and zero student PII. Sheets carry an honest <strong>AI Draft</strong> (<code>eu-ai-draft</code>) footer until explicit human sign-off (<code>eu-ai-reviewed</code>), logged in a local SHA-256 hash-chained journal (<code>ledger.jsonl</code>).",

      "arch.index": "03 — ARCHITECTURE",
      "arch.title": "Ten composable organs. Zero upstream fork.",
      "arch.lead": "The Ivory Tower extends DeepSeek Harness (<code>dsh</code>) strictly through public plugin seams — keeping KV-cache hit rates above 91% and every course stored cleanly in plain local folders.",
      "arch.link": "Read the full architecture & TypeScript contracts on GitHub",
      "arch.r1.k": "Shell & Desktop",
      "arch.r1.v": "Self-contained Electron desktop app + Paper & Ink workspace organized by Courses (<code>~/IvoryTower/Courses/</code>).",
      "arch.r2.k": "Control & Memory",
      "arch.r2.v": "<code>Plan · Build · Review</code> posture guard (<code>dsh-regisseur</code>) + EN/DE language-preserving session compaction.",
      "arch.r3.k": "Page & Plates",
      "arch.r3.v": "Local Typst A4/Letter proofing (<code>70/30 · 50/50 · Full View</code>), <code>.PDF</code> &amp; <code>.DOCX</code> export, and deterministic SVG plates.",
      "arch.r4.k": "Knowledge & Archive",
      "arch.r4.v": "SSRF-guarded Web Missions + local SQLite FTS5 &amp; SHA-256 source vault (<code>dsh-fundus</code>).",
      "arch.r5.k": "Editorial Journal",
      "arch.r5.v": "Zero-prompt-token SHA-256 hash-chained activity ledger (<code>dsh-morgue</code>) with point-in-time replay.",

      "dl.index": "04 — DOWNLOAD · v0.2.6",
      "dl.title": "Install the desktop studio.",
      "dl.lead": "Self-contained 1-click installers hosted directly on GitHub Releases — no Node.js, Python, or terminal required. Bring your own local or cloud model key.",
      "dl.mac.sub": "Apple Silicon · .dmg",
      "dl.mac.desc": "Self-contained desktop bundle for M1–M4 Macs. Stores courses cleanly outside iCloud/TCC in <code>~/IvoryTower/</code>.",
      "dl.mac.cta": "Download for macOS",
      "dl.linux.sub": "x86_64 · .AppImage",
      "dl.linux.desc": "Single portable AppImage bundling the full studio runtime and local Typst proofing engine.",
      "dl.linux.cta": "Download .AppImage",
      "dl.win.badge": "Coming next",
      "dl.win.sub": "x64 Installer · .exe",
      "dl.win.desc": "Native Windows installer target is next in line on GitHub Releases. Follow releases for the drop.",
      "dl.win.cta": "View GitHub Releases",
      "dl.dev.title": "Developers &amp; <code>dsh</code> Users",
      "dl.dev.sub": "Install the TypeScript contracts or inspect the 11-package monorepo.",
      "dl.dev.copy": "Copy",
      "dl.dev.copied": "Copied",
      "dl.dev.github": "Source on GitHub",

      "footer.tagline": "Co-authoring without surrendering authorship.",
      "footer.releases": "Releases",
      "footer.license": "MIT License",
      "footer.privacy": "Zero cookies · Zero tracking · Zero third-party requests",
      "footer.builtOn": "By <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Jan Paul Dahlke</a> · Built zero-fork on DeepSeek Harness (dsh) · MIT"
    },

    de: {
      pageTitle: "The Ivory Tower — Gemeinsam schreiben, ohne die eigene Handschrift abzugeben",
      skip: "Zum Inhalt springen",
      "nav.walkthroughs": "Praxis-Demos",
      "nav.principles": "Funktionsweise",
      "nav.architecture": "Architektur",
      "nav.download": "Download",
      "nav.cta": "Download",

      "hero.eyebrow": "OPEN-SOURCE-CO-AUTHORING-STUDIO · MIT · v0.2.6",
      "hero.title": "Gemeinsam schreiben, ohne die eigene Handschrift abzugeben.",
      "hero.lead": "Ein ruhiges, papierbasiertes Dokumenten-, Recherche- & Vektor-Bildtafel-Studio für Lehrkräfte, Wissenschaft und seriöses Schreiben — zero-fork auf DeepSeek Harness (<code>dsh</code>).",
      "hero.ctaDownload": "Desktop-App herunterladen",
      "hero.ctaTrailer": "45s-Trailer ansehen",
      "hero.trust1": "MIT Open Source",
      "hero.trust2": "Lokal-zuerst (macOS · Linux · Windows)",
      "hero.trust3": "Jedes Modell (BYOK)",
      "hero.trust4": "Keine Schülerdaten & kein Tracking",

      "trailer.barTitle": "Studio-Trailer im Überblick",
      "trailer.barRight": "Setzerei · Fundus · Bildtafeln · Regisseur",
      "trailer.playOverlay": "45s-Trailer abspielen",

      "walk.index": "01 — PRAXIS-DEMOS",
      "walk.title": "Drei echte Sitzungen — direkt auf dem A4-Bogen.",
      "walk.lead": "Jede Demo unten wurde direkt aus der Desktop-App in 1080p aufgenommen — mit lokalem Typst-Satz, geprüften Primärquellen, Vektor-Bildtafeln und striktem Lektorat.",
      "walk.playOverlay": "Demo abspielen",
      "walk.t1.title": "Verifizierte Recherche & Quellen-Nachweis",
      "walk.t1.sub": "Web Mission → Fundus SHA-256 → 3-Bogen-PDF",
      "walk.t2.title": "Direkt aufs Papier · Mathe, Bildtafel & Word",
      "walk.t2.sub": "Typst-Formeln, SVG-Kreislauf, Übernehmen & .DOCX",
      "walk.t3.title": "Striktes Lektorat & Randnotizen (EN)",
      "walk.t3.sub": "Rawls vs. Nozick, Prüfmodus & 📌 Randnotizen",

      "prin.index": "02 — SO SCHÜTZT ES IHRE ARBEIT",
      "prin.title": "Ein ruhiger Schreibtisch, keine Fließband-KI.",
      "prin.lead": "Übliche Chat-Oberflächen behandeln Texte wie Wegwerf-Streams. The Ivory Tower trennt Entwurf, Quellenprüfung, Bildtafeln und menschliche Freigabe in klare, prüfbare Schritte.",
      "prin.c1.title": "Direkt aufs Papier — Ihre Hand bleibt geschützt",
      "prin.c1.body": "Klicken Sie direkt auf jeden Block des A4-Bogens, um Text, Tabellen oder Formeln in einer Paper-Card zu ändern (<code>0 ms</code>, null KI-Aufrufe). Ihre Absätze bleiben als <code>origin: 'human'</code> geschützt; KI-Vorschläge erscheinen direkt am Block mit 1-Klick <strong>Übernehmen &amp; PDF</strong> sowie sauberem <strong>.DOCX</strong>-Export.",
      "prin.c2.title": "Kryptografischer Zitat-Nachweis",
      "prin.c2.body": "Begrenzte Web-Recherchen (<code>discover → fetch → verify</code>) speisen ein lokales SQLite-FTS5- &amp; SHA-256-Archiv für Ihre <code>.docx</code>-, <code>.odt</code>-, <code>.pdf</code>-, <code>.md</code>-, <code>.csv</code>-Dateien und Bilder. Primärzitate werden direkt per <code>passageId</code> übernommen — stilles Umformulieren wird vor dem Druck abgefangen.",
      "prin.c3.title": "Deterministische Vektor-Bildtafeln & Striktes Lektorat",
      "prin.c3.body": "Erstellen Sie gestochen scharfe SVG-Zeitstrahlen, Diagramme, Kreisläufe und Arbeitsblatt-Aufgaben — ganz ohne verzerrten KI-Bildtext. Im Modus <strong>Prüfen (Lektorat)</strong> heftet die KI nicht druckende <span class=\"pin-tag\">📌 Notizen</span> direkt an Blöcke, ohne ein einziges Wort zu verändern.",
      "prin.c4.title": "Jedes Modell (BYOK) & Ehrliche Transparenz",
      "prin.c4.body": "Läuft mit lokalen GPUs (<code>llama.cpp</code> / <code>Ollama</code>), Schul- oder Hochschul-Proxys sowie OpenRouter/Cloud-APIs — ohne Schülerdaten. Jedes Blatt trägt ehrlich den Hinweis <strong>KI-Entwurf</strong> (<code>eu-ai-draft</code>) bis zur bewussten Freigabe (<code>eu-ai-reviewed</code>), protokolliert im lokalen SHA-256-Journal (<code>ledger.jsonl</code>).",

      "arch.index": "03 — ARCHITEKTUR",
      "arch.title": "Zehn modulare Bausteine. Null Upstream-Fork.",
      "arch.lead": "The Ivory Tower erweitert DeepSeek Harness (<code>dsh</code>) ausschließlich über saubere Plugin-Schnittstellen — mit über 91 % KV-Cache-Trefferquote und lokaler Kurs-Ablage.",
      "arch.link": "Vollständige Architektur & TypeScript-Verträge auf GitHub lesen",
      "arch.r1.k": "Shell & Desktop",
      "arch.r1.v": "Eigenständige Electron-Desktop-App + Paper-&-Ink-Arbeitsplatz nach Kursen organisiert (<code>~/IvoryTower/Courses/</code>).",
      "arch.r2.k": "Steuerung & Gedächtnis",
      "arch.r2.v": "<code>Planen · Schreiben · Prüfen</code>-Schalter (<code>dsh-regisseur</code>) + sprachwahrende Sitzungs-Kompaktierung (DE/EN).",
      "arch.r3.k": "Setzerei & Bildtafeln",
      "arch.r3.v": "Lokaler Typst-A4-Satz (<code>70/30 · 50/50 · Vollbild</code>), <code>.PDF</code>- &amp; <code>.DOCX</code>-Export sowie deterministische SVG-Bildtafeln.",
      "arch.r4.k": "Wissen & Fundus",
      "arch.r4.v": "SSRF-geschützte Web Missions + lokales SQLite-FTS5- &amp; SHA-256-Quellenarchiv (<code>dsh-fundus</code>).",
      "arch.r5.k": "Redaktionsarchiv",
      "arch.r5.v": "Tokenfreies, SHA-256-verkettetes Aktivitätsjournal (<code>dsh-morgue</code>) mit exakter Nachvollziehbarkeit.",

      "dl.index": "04 — DOWNLOAD · v0.2.6",
      "dl.title": "Desktop-Studio installieren.",
      "dl.lead": "Eigenständige 1-Klick-Installer direkt über GitHub Releases — kein Node.js, Python oder Terminal nötig. Einfach eigenen lokalen oder Cloud-Modellschlüssel verbinden.",
      "dl.mac.sub": "Apple Silicon · .dmg",
      "dl.mac.desc": "Eigenständiges Desktop-Paket für M1–M4 Macs. Legt Kurse sauber außerhalb von iCloud/TCC in <code>~/IvoryTower/</code> ab.",
      "dl.mac.cta": "Für macOS laden",
      "dl.linux.sub": "x86_64 · .AppImage",
      "dl.linux.desc": "Einzelnes portables AppImage mit komplettem Studio-Runtime und lokalem Typst-Satzsystem.",
      "dl.linux.cta": ".AppImage laden",
      "dl.win.badge": "Folgt in Kürze",
      "dl.win.sub": "x64 Installer · .exe",
      "dl.win.desc": "Der native Windows-Installer folgt als Nächstes auf GitHub Releases.",
      "dl.win.cta": "GitHub Releases öffnen",
      "dl.dev.title": "Entwickler &amp; <code>dsh</code>-Nutzer",
      "dl.dev.sub": "TypeScript-Verträge installieren oder das 11-Paket-Monorepo ansehen.",
      "dl.dev.copy": "Kopieren",
      "dl.dev.copied": "Kopiert",
      "dl.dev.github": "Quellcode auf GitHub",

      "footer.tagline": "Gemeinsam schreiben, ohne die eigene Handschrift abzugeben.",
      "footer.releases": "Releases",
      "footer.license": "MIT-Lizenz",
      "footer.privacy": "Keine Cookies · Kein Tracking · Keine Drittanbieter-Anfragen",
      "footer.builtOn": "Von <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Jan Paul Dahlke</a> · Zero-Fork auf DeepSeek Harness (dsh) · MIT"
    }
  };

  const DEMOS = {
    "v2-01": {
      src: "assets/videos/v2-01-de-verifiziertes-materialpaket.mp4",
      poster: "assets/posters/v2-01.jpg",
      tag: "Art. 1 & Art. 20 GG",
      en: {
        title: "Verified Research & Quote Provenance",
        meta: "DE · Politik 10 · 1:33 · 1080p",
        desc: "The agent retrieves the official German Basic Law (Art. 1 & Art. 20 GG) through a bounded Web Mission, indexes both statutes locally in Fundus, hydrates verbatim quotes by cryptographic <code>passageId</code>, and exports a 3-sheet teaching packet.",
        highlights: [
          "Bounded web research (<code>discover → fetch → verify</code>) with deterministic citation checks",
          "Zero-transcription <code>passageId</code> verbatim hydration catches silent AI paraphrasing",
          "3-sheet A4 Typst packet: source sheet, student worksheet &amp; teacher rubric"
        ]
      },
      de: {
        title: "Verifizierte Recherche & Quellen-Nachweis",
        meta: "DE · Politik 10 · 1:33 · 1080p",
        desc: "Die KI ruft die amtliche Textfassung von Art. 1 und Art. 20 GG über eine begrenzte Web Mission ab, archiviert beide Quellen lokal im Fundus, übernimmt Originalzitate wortgetreu per <code>passageId</code> und exportiert ein 3-Bogen-Materialpaket.",
        highlights: [
          "Begrenzte Web-Recherche (<code>discover → fetch → verify</code>) mit deterministischer Quellenprüfung",
          "Wortgetreue <code>passageId</code>-Übernahme verhindert stilles Umformulieren",
          "3-Bogen-A4-Paket: Quellenbogen, Arbeitsblatt &amp; Erwartungshorizont"
        ]
      }
    },
    "v2-02": {
      src: "assets/videos/v2-02-de-physik-direkt-aufs-papier.mp4",
      poster: "assets/posters/v2-02.jpg",
      tag: "COP · SVG Plate · .DOCX",
      en: {
        title: "Direct on Paper · Math, Plates & Word Export",
        meta: "DE · Physik 10 · 2:08 · 1080p",
        desc: "A Grade 10 physics heat-pump worksheet built live with Typst equations and a deterministic SVG cycle diagram. Click directly on the A4 paper to edit in your own hand, review an AI proposal with 1-click <strong>Accept &amp; PDF</strong>, and export editable <code>.DOCX</code>.",
        highlights: [
          "Live Typst math (<code>COP = Q_heiz / W_el</code>) + deterministic SVG heat-pump cycle plate",
          "Click directly on the A4 sheet to edit (<code>origin: 'human'</code>) — never overwritten by AI",
          "1-click zero-LLM <strong>Accept &amp; PDF</strong>, human sign-off footer &amp; editable Word (<code>.docx</code>)"
        ]
      },
      de: {
        title: "Direkt aufs Papier · Mathe, Bildtafel & Word-Export",
        meta: "DE · Physik 10 · 2:08 · 1080p",
        desc: "Ein Physik-Arbeitsblatt (Klasse 10) zur Wärmepumpe mit Typst-Formeln und deterministischer SVG-Kreislauf-Bildtafel. Direkt auf dem A4-Bogen selbst editieren („Eigene Hand“), KI-Vorschlag per 1-Klick <strong>Übernehmen &amp; PDF</strong> prüfen und als <code>.DOCX</code> exportieren.",
        highlights: [
          "Live Typst-Mathematik (<code>COP = Q_heiz / W_el</code>) + gestochen scharfe SVG-Bildtafel",
          "Direkt aufs A4-Blatt klicken &amp; selbst editieren — eigene Sätze bleiben geschützt",
          "1-Klick <strong>Übernehmen &amp; PDF</strong>, bewusste Freigabe &amp; editierbare Word-Datei (<code>.docx</code>)"
        ]
      }
    },
    "v2-03": {
      src: "assets/videos/v2-03-en-philosophy-peer-review.mp4",
      poster: "assets/posters/v2-03.jpg",
      tag: "Review Lock · 📌 Notes",
      en: {
        title: "Strict Peer Review & Margin Notes",
        meta: "EN · Philosophy 12/13 · 2:01 · 1080p",
        desc: "Building a Grade 12/13 Political Philosophy seminar packet comparing Rawls and Nozick — then locking <strong>Review</strong> mode so the AI critiques argument sharpness and pacing via non-printing <code>📌</code> margin notes without altering a single word.",
        highlights: [
          "2-page seminar packet with comparison table, vector Plate &amp; grading rubric",
          "Locking <strong>Review</strong> mode blocks all edits — agent attaches non-printing <code>📌</code> margin notes only",
          "Read &amp; resolve notes right inside the paper overlay, then export <code>.PDF</code> &amp; <code>.DOCX</code>"
        ]
      },
      de: {
        title: "Striktes Lektorat & Randnotizen (EN)",
        meta: "EN · Philosophie 12/13 · 2:01 · 1080p",
        desc: "Ein englischsprachiges Seminar-Paket zu Rawls vs. Nozick — anschließend sperrt der Modus <strong>Prüfen (Lektorat)</strong> alle Textänderungen: Die KI heftet ausschließlich nicht druckende <code>📌</code>-Randnotizen direkt an die betroffenen Blöcke.",
        highlights: [
          "Zweiseitiges Seminar-Paket mit Vergleichstabelle, Vektor-Bildtafel &amp; Bewertungsraster",
          "Der Modus <strong>Prüfen</strong> sperrt Edits — die KI darf nur <code>📌</code>-Randnotizen anheften",
          "Notizen direkt im Papier-Overlay lesen &amp; abhaken, danach Export als <code>.PDF</code> &amp; <code>.DOCX</code>"
        ]
      }
    }
  };

  let currentLang = detectInitialLang();
  let currentDemo = "v2-01";

  const trailerVideo = document.getElementById("trailer-video");
  const trailerOverlay = document.getElementById("trailer-play-overlay");
  const watchTrailerBtn = document.getElementById("watch-trailer-btn");

  const walkVideo = document.getElementById("walk-video");
  const walkOverlay = document.getElementById("walk-play-overlay");
  const walkPanel = document.getElementById("walk-panel");
  const walkTabs = Array.from(document.querySelectorAll(".walk-tab"));
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const copyNpmBtn = document.getElementById("copy-npm-btn");

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "de" || paramLang === "en") return paramLang;
    try {
      const saved = window.localStorage.getItem("ivory-lang");
      if (saved === "de" || saved === "en") return saved;
    } catch (_) {
      // ignore storage errors
    }
    const navLang = (navigator.language || "en").toLowerCase();
    return navLang.startsWith("de") ? "de" : "en";
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });

    renderDemoText(currentDemo);

    try {
      window.localStorage.setItem("ivory-lang", lang);
    } catch (_) {
      // ignore storage errors
    }
  }

  function renderDemoText(demoKey) {
    const demo = DEMOS[demoKey];
    if (!demo) return;
    const copy = demo[currentLang] || demo.en;

    document.getElementById("walk-bar-title").textContent = copy.title;
    document.getElementById("walk-bar-meta").textContent = copy.meta;
    document.getElementById("walk-bar-tag").textContent = demo.tag;
    document.getElementById("walk-detail-title").textContent = copy.title;
    document.getElementById("walk-detail-desc").innerHTML = copy.desc;

    const listEl = document.getElementById("walk-highlights");
    listEl.innerHTML = copy.highlights.map((item) => `<li>${item}</li>`).join("");
  }

  function selectDemo(demoKey) {
    if (!DEMOS[demoKey]) return;
    currentDemo = demoKey;
    const demo = DEMOS[demoKey];

    walkTabs.forEach((tab) => {
      const active = tab.dataset.demo === demoKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      if (active) {
        walkPanel.setAttribute("aria-labelledby", tab.id);
      }
    });

    walkVideo.pause();
    walkVideo.setAttribute("poster", demo.poster);
    const sourceEl = walkVideo.querySelector("source");
    if (sourceEl.getAttribute("src") !== demo.src) {
      sourceEl.setAttribute("src", demo.src);
      walkVideo.load();
    }
    walkOverlay.classList.remove("is-hidden");
    renderDemoText(demoKey);
  }

  function bindVideoOverlay(video, overlay, otherVideo) {
    overlay.addEventListener("click", () => {
      if (otherVideo && !otherVideo.paused) otherVideo.pause();
      overlay.classList.add("is-hidden");
      video.play().catch(() => {});
    });

    video.addEventListener("play", () => {
      if (otherVideo && !otherVideo.paused) otherVideo.pause();
      overlay.classList.add("is-hidden");
    });

    video.addEventListener("ended", () => {
      overlay.classList.remove("is-hidden");
    });
  }

  bindVideoOverlay(trailerVideo, trailerOverlay, walkVideo);
  bindVideoOverlay(walkVideo, walkOverlay, trailerVideo);

  watchTrailerBtn.addEventListener("click", () => {
    document.getElementById("trailer-stage").scrollIntoView({ behavior: "smooth", block: "center" });
    if (!walkVideo.paused) walkVideo.pause();
    trailerOverlay.classList.add("is-hidden");
    trailerVideo.play().catch(() => {});
  });

  walkTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectDemo(tab.dataset.demo));
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  copyNpmBtn.addEventListener("click", () => {
    const cmd = "npm install the-ivory-tower";
    const done = () => {
      const dict = I18N[currentLang] || I18N.en;
      copyNpmBtn.textContent = dict["dl.dev.copied"];
      copyNpmBtn.classList.add("is-copied");
      window.setTimeout(() => {
        copyNpmBtn.textContent = (I18N[currentLang] || I18N.en)["dl.dev.copy"];
        copyNpmBtn.classList.remove("is-copied");
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(done).catch(done);
    } else {
      done();
    }
  });

  // Initialize
  applyLanguage(currentLang);
  selectDemo(currentDemo);
})();
