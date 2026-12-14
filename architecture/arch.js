(() => {
  const I18N = {
    en: {
      pageTitle: "Architecture — The Ivory Tower (v0.3.0)",
      skip: "Skip to content",
      "nav.home": "Overview",
      "nav.layers": "Modules",
      "nav.tooling": "Contracts & CI",
      "nav.download": "Download",
      "nav.cta": "Download",

      "arch.back": "← Back to The Ivory Tower",
      "arch.eyebrow": "Technical Architecture · Zero-Fork on dsh · v0.3.0",
      "arch.title": "Eleven runtime modules. One zero-fork architecture.",
      "arch.lead": "For developers, contributors, and IT teams: The Ivory Tower ships <strong>11 runtime Studio modules</strong> (<code>packages/dsh-*</code>, <code>AGPL-3.0-or-later</code>), <code>dsh-build-tools</code> (<code>MIT</code>), and the external MIT companion <code>dsh-cache-pilot@0.2.0</code>. The desktop shell (<code>apps/ivory-desktop</code>, Electron 44) wraps upstream <code>@deepseek-ai/dsh@0.2.2-rc.5</code> strictly through public plugin seams — zero fork, <code>91%+</code> KV-cache prefix hit rate, and plain local course folders (<code>~/IvoryTower/Courses/</code>).",
      "arch.f1": "11 runtime modules · AGPL-3.0-or-later",
      "arch.f2": "dsh-cache-pilot@0.2.0 · MIT · 91%+ KV-cache hit rate",
      "arch.f3": "Electron 44 · @deepseek-ai/dsh@0.2.2-rc.5 · Zero-Fork",
      "arch.f4": "dsh-build-tools · MIT · Local ~/IvoryTower/Courses/",

      "layers.index": "01 · RUNTIME LAYERS (v0.3.0)",
      "layers.title": "Shipped module breakdown.",
      "layers.lead": "Every module owns one bounded responsibility and communicates through typed contracts rather than ad-hoc prompt glue.",

      "l1.title": "1. Shell & Desktop",
      "l1.meta": "Desktop wrapper + 1 runtime module",
      "l1.m1": "Zero-fork Electron 44 desktop app wrapping <code>@deepseek-ai/dsh@0.2.2-rc.5</code>. Full EN/DE i18n, quiet SemVer update checker against GitHub Releases, and self-contained installers for macOS Apple Silicon (<code>.dmg</code>), Linux (<code>.deb</code> w/ AppArmor &amp; static-FUSE3 <code>.AppImage</code>), and Windows (<code>.exe</code>).",
      "l1.m2": "Paper &amp; Ink workspace theme, Course shelf (<code>~/IvoryTower/Courses/</code>), Plane 3 Ivory Tower Drawer (real local opt-out toggles for Morgue, Echo, and Cache Pilot), and Tier-1 opt-in error reporting (GitHub Issue, email to <code>support@the-ivory-tower.app</code>, or Copy Report — never transmitted automatically).",

      "l2.title": "2. Control & Context",
      "l2.meta": "2 runtime modules + external MIT companion",
      "l2.m1": "<code>Plan · Build · Review</code> posture guard, APFS <code>.dsh/*</code> write shield, BM25 specialist tool gateway (keeps tool definitions lean for cache stability), and bounded exit gate.",
      "l2.m2": "DE/EN language-preserving 7-section editorial checkpoints for long co-authoring sessions without losing document state or tone.",
      "l2.m3": "External MIT companion package providing headless KV-cache prefix metering (<code>91%+</code> prefix hit rate) and a Runaway Cost Circuit Breaker (spend-velocity guard protecting both cloud APIs and local GPUs from runaway loops).",

      "l3.title": "3. Craft",
      "l3.meta": "3 runtime modules",
      "l3.m1": "Typed 8-block AST workbench, <code>origin: 'human'</code> proposal lock (AI edits arrive as reviewable proposals with 1-click zero-LLM <code>Accept &amp; PDF</code>), Paper-Card direct-on-sheet overlay, Fundus Spotlight (<code>+ Block → From Library…</code>), local Typst A4/Letter proofing, and deterministic <code>.pdf</code> / <code>.docx</code> export.",
      "l3.m2": "Fixed deterministic Typst preambles and print-ready document templates — the model emits structured blocks and never improvises fragile raw layout code.",
      "l3.m3": "Deterministic vector SVG plate generator for crisp print-grade timelines, charts, causal flows, and worksheet exercises with zero garbled raster text.",

      "l4.title": "4. Knowledge & Craft Memory",
      "l4.meta": "4 runtime modules",
      "l4.m1": "Local Human Library backed by SQLite FTS5 &amp; SHA-256 content addressing: <code>.docx</code>, <code>.odt</code>, <code>.pdf</code>, <code>.md</code>, <code>.csv</code> intake, source-first view with AND/OR tags, zero-history local $0 Vision Auto-Tagger (plus manual lightbox tag editing), MediaGrid image staging, and 1-click cryptographic <code>passageId</code> verbatim quote &amp; image insertion into Galley.",
      "l4.m2": "Opt-in 4-Pin <code>COLD → WARM → HOT</code> affirmative craft memory remembering course &amp; formatting preferences across sessions. Stored strictly locally on the user's machine (no student data), toggleable anytime in Plane 3.",
      "l4.m3": "SSRF-guarded, budget-bounded web research (<code>discover → fetch → verify</code>) that checks every cited claim and figure against stored page artifacts before writing to the sheet.",
      "l4.m4": "Pluggable candidate-URL discovery companion (Serper, local browser39, or SearXNG) passing only URLs into the mission allowlist gate.",

      "l5.title": "5. Compliance",
      "l5.meta": "1 runtime module",
      "l5.m1": "Zero-prompt-token, SHA-256 checksum-chained editorial journal (<code>ledger.jsonl</code>) with pure Redux replay, explicit <code>eu-ai-draft</code> → <code>eu-ai-reviewed</code> human sign-off colophon, and an opt-out toggle in Plane 3 for private projects.",

      "tools.index": "02 · CONTRACTS, BUILD & IT",
      "tools.title": "Build tooling, TypeScript contracts & contributing.",
      "tools.c1.title": "TypeScript Contracts & Build Tools",
      "tools.c1.body": "Install the published TypeScript contracts from npm, or inspect <code>dsh-build-tools</code> (<code>MIT</code>) and the 11 runtime packages under <code>packages/</code>. Start with the <a href=\"https://github.com/janpauldahlke/the-ivory-tower#studio-laws\" target=\"_blank\" rel=\"noopener noreferrer\">Studio Laws &amp; Quickstart</a> in <code>README.md</code> and run <code>pnpm run ci</code> to verify all tests and bundle conformance before opening a PR or issue.",
      "tools.c2.title": "For IT Admins, Licensing & Verification",
      "tools.c2.body": "Courses live in plain local folders (<code>~/IvoryTower/Courses/</code>) with zero telemetry and zero mandatory cloud backend. Release artifacts are built via public GitHub Actions and published with <code>SHA256SUMS.txt</code>. Runtime Studio modules are licensed under <code>AGPL-3.0-or-later</code> (<code>dsh-build-tools</code> and <code>dsh-cache-pilot</code> under <code>MIT</code>); commercial licenses &amp; IT inquiries: <a href=\"mailto:support@the-ivory-tower.app\">support@the-ivory-tower.app</a>.",
      "tools.copy": "Copy",
      "tools.copied": "Copied",
      "tools.github": "Source on GitHub",
      "tools.release": "v0.3.0 Release & SHA256SUMS ↗",

      "footer.tagline": "Co-authoring without surrendering authorship.",
      "footer.home": "Overview",
      "footer.releases": "Releases",
      "footer.contact": "Support",
      "footer.legal": "Impressum & Privacy",
      "footer.privacy": "Zero cookies · Zero tracking · Runs locally on your computer",
      "footer.builtOn": "By <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Hagbard Celine</a> · <a href=\"https://github.com/janpauldahlke/the-ivory-tower/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener noreferrer\">AGPL-3.0</a> · <a href=\"../llms.txt\">llms.txt</a>"
    },

    de: {
      pageTitle: "Architektur — The Ivory Tower (v0.3.0)",
      skip: "Zum Inhalt springen",
      "nav.home": "Übersicht",
      "nav.layers": "Module",
      "nav.tooling": "Verträge & CI",
      "nav.download": "Download",
      "nav.cta": "Download",

      "arch.back": "← Zurück zu The Ivory Tower",
      "arch.eyebrow": "Technische Architektur · Zero-Fork auf dsh · v0.3.0",
      "arch.title": "Elf Laufzeit-Module. Eine Zero-Fork-Architektur.",
      "arch.lead": "Für Entwickler, Mitwirkende und IT-Teams: The Ivory Tower liefert <strong>11 Laufzeit-Studio-Module</strong> (<code>packages/dsh-*</code>, <code>AGPL-3.0-or-later</code>), <code>dsh-build-tools</code> (<code>MIT</code>) sowie den externen MIT-Begleiter <code>dsh-cache-pilot@0.2.0</code>. Die Desktop-App (<code>apps/ivory-desktop</code>, Electron 44) bindet Upstream-<code>@deepseek-ai/dsh@0.2.2-rc.5</code> strikt über öffentliche Plugin-Schnittstellen ein — kein Fork, <code>91%+</code> KV-Cache-Präfix-Trefferquote und lokale Kursordner (<code>~/IvoryTower/Courses/</code>).",
      "arch.f1": "11 Laufzeit-Module · AGPL-3.0-or-later",
      "arch.f2": "dsh-cache-pilot@0.2.0 · MIT · 91%+ KV-Cache-Quote",
      "arch.f3": "Electron 44 · @deepseek-ai/dsh@0.2.2-rc.5 · Zero-Fork",
      "arch.f4": "dsh-build-tools · MIT · Lokal ~/IvoryTower/Courses/",

      "layers.index": "01 · LAUFZEIT-SCHICHTEN (v0.3.0)",
      "layers.title": "Ausgelieferte Module im Überblick.",
      "layers.lead": "Jedes Modul trägt eine klar abgegrenzte Verantwortung und kommuniziert über typisierte Verträge statt fragiler Prompt-Verkettungen.",

      "l1.title": "1. Shell & Desktop",
      "l1.meta": "Desktop-Wrapper + 1 Laufzeit-Modul",
      "l1.m1": "Zero-Fork-Electron-44-Desktop-App rund um <code>@deepseek-ai/dsh@0.2.2-rc.5</code>. Vollständige DE/EN-Lokalisierung, ruhige SemVer-Update-Prüfung gegen GitHub Releases sowie eigenständige Pakete für macOS Apple Silicon (<code>.dmg</code>), Linux (<code>.deb</code> inkl. AppArmor &amp; Static-FUSE3-<code>.AppImage</code>) und Windows (<code>.exe</code>).",
      "l1.m2": "Paper-&amp;-Ink-Oberfläche, Kursregal (<code>~/IvoryTower/Courses/</code>), Plane-3-Ivory-Tower-Drawer (echte lokale Opt-out-Schalter für Morgue, Echo und Cache Pilot) sowie freiwillige Tier-1-Fehlermeldung (GitHub Issue, E-Mail an <code>support@the-ivory-tower.app</code> oder Bericht kopieren — niemals automatisch gesendet).",

      "l2.title": "2. Steuerung & Kontext",
      "l2.meta": "2 Laufzeit-Module + externer MIT-Begleiter",
      "l2.m1": "<code>Planen · Schreiben · Prüfen</code>-Schutzschalter, APFS-<code>.dsh/*</code>-Schreibschutz, BM25-Spezialwerkzeug-Gateway (hält Tool-Definitionen schlank für Cache-Stabilität) und begrenztes Exit-Gate.",
      "l2.m2": "DE/EN-sprachwahrende 7-Abschnitte-Redaktions-Checkpoints für lange Arbeitssitzungen ohne Verlust von Dokumentzustand oder Tonalität.",
      "l2.m3": "Externes MIT-Begleitpaket für Headless-KV-Cache-Präfix-Messung (<code>91%+</code> Präfix-Trefferquote) und Kosten-Schutzschalter (Spend-Velocity-Wächter für Cloud-APIs und lokale GPUs gegen Endlosschleifen).",

      "l3.title": "3. Setzerei & Grafik (Craft)",
      "l3.meta": "3 Laufzeit-Module",
      "l3.m1": "Typisierte 8-Block-AST-Werkbank, <code>origin: 'human'</code>-Vorschlagssperre (KI-Änderungen erscheinen als prüfbare Vorschläge mit 1-Klick-<code>Übernehmen &amp; PDF</code> ohne LLM-Aufruf), Paper-Card-Overlay direkt auf dem Blatt, Fundus-Spotlight (<code>+ Block → Aus Bibliothek…</code>), lokaler Typst-A4/Letter-Satz sowie deterministischer <code>.pdf</code>- &amp; <code>.docx</code>-Export.",
      "l3.m2": "Feste deterministische Typst-Präambeln und druckfertige Dokumentvorlagen — das Modell liefert strukturierte Blöcke und improvisiert nie fragilen Satzcode.",
      "l3.m3": "Deterministischer Vektor-SVG-Bildtafel-Generator für scharfe Zeitstrahlen, Diagramme, Abläufe und Arbeitsblatt-Aufgaben ohne verwaschenen KI-Bildtext.",

      "l4.title": "4. Wissen & Handwerks-Gedächtnis",
      "l4.meta": "4 Laufzeit-Module",
      "l4.m1": "Lokale Bibliothek (Human Library) auf Basis von SQLite FTS5 &amp; SHA-256-Inhaltsadressierung: Import für <code>.docx</code>, <code>.odt</code>, <code>.pdf</code>, <code>.md</code>, <code>.csv</code>, quellenorientierte Ansicht mit UND/ODER-Tags, verlaufsfreier lokaler $0-Vision-Auto-Tagger (plus manuelle Tag-Bearbeitung im Lightbox-Dialog), MediaGrid-Bildablage sowie 1-Klick-Übernahme kryptografisch geprüfter <code>passageId</code>-Zitate und Bilder aufs Blatt.",
      "l4.m2": "Freiwilliges 4-Pin-<code>COLD → WARM → HOT</code>-Handwerks-Gedächtnis für Kurs- und Formatierungsvorlieben über Sitzungen hinweg. Strikt lokal auf dem eigenen Rechner gespeichert (keine Schülerdaten), jederzeit in Plane 3 abschaltbar.",
      "l4.m3": "SSRF-geschützte, budgetbegrenzte Web-Recherche (<code>discover → fetch → verify</code>), die jede zitierte Aussage und Zahl gegen gespeicherte Seitenartefakte abgleicht.",
      "l4.m4": "Austauschbarer URL-Discovery-Begleiter (Serper, lokales browser39 oder SearXNG), der ausschließlich Kandidaten-URLs an die Mission-Allowlist übergibt.",

      "l5.title": "5. Compliance",
      "l5.meta": "1 Laufzeit-Modul",
      "l5.m1": "Tokenfreies, SHA-256-prüfsummenverkettetes Redaktionsjournal (<code>ledger.jsonl</code>) mit reinem Redux-Replay, expliziter <code>eu-ai-draft</code> → <code>eu-ai-reviewed</code>-Freigabe-Fußzeile und Opt-out-Schalter in Plane 3 für private Projekte.",

      "tools.index": "02 · VERTRÄGE, BUILD & IT",
      "tools.title": "Build-Tools, TypeScript-Verträge & Mitwirken.",
      "tools.c1.title": "TypeScript-Verträge & Build-Tools",
      "tools.c1.body": "Installieren Sie die veröffentlichten TypeScript-Verträge via npm oder sehen Sie sich <code>dsh-build-tools</code> (<code>MIT</code>) und die 11 Laufzeitpakete unter <code>packages/</code> an. Einstieg über die <a href=\"https://github.com/janpauldahlke/the-ivory-tower#studio-laws\" target=\"_blank\" rel=\"noopener noreferrer\">Studio Laws &amp; Quickstart</a> in der <code>README.md</code>; vor jedem PR oder Issue alle Tests und Konformitätsprüfungen mit <code>pnpm run ci</code> lokal prüfen.",
      "tools.c2.title": "Für IT-Admins, Lizenzen & Prüfung",
      "tools.c2.body": "Alle Kurse liegen in normalen lokalen Ordnern (<code>~/IvoryTower/Courses/</code>) ohne Telemetrie und ohne Cloud-Zwang. Release-Dateien entstehen in öffentlichen GitHub Actions und werden mit <code>SHA256SUMS.txt</code> veröffentlicht. Laufzeit-Module stehen unter <code>AGPL-3.0-or-later</code> (<code>dsh-build-tools</code> und <code>dsh-cache-pilot</code> unter <code>MIT</code>); kommerzielle Lizenzen &amp; IT-Anfragen: <a href=\"mailto:support@the-ivory-tower.app\">support@the-ivory-tower.app</a>.",
      "tools.copy": "Kopieren",
      "tools.copied": "Kopiert",
      "tools.github": "Quellcode auf GitHub",
      "tools.release": "v0.3.0 Release & SHA256SUMS ↗",

      "footer.tagline": "Gemeinsam schreiben, ohne den Text aus der Hand zu geben.",
      "footer.home": "Übersicht",
      "footer.releases": "Releases",
      "footer.contact": "Support",
      "footer.legal": "Impressum & Datenschutz",
      "footer.privacy": "Keine Cookies · Kein Tracking · Läuft lokal auf Ihrem Rechner",
      "footer.builtOn": "Von <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Hagbard Celine</a> · <a href=\"https://github.com/janpauldahlke/the-ivory-tower/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener noreferrer\">AGPL-3.0</a> · <a href=\"../llms.txt\">llms.txt</a>"
    }
  };

  let currentLang = detectInitialLang();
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

    try {
      window.localStorage.setItem("ivory-lang", lang);
    } catch (_) {
      // ignore storage errors
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  if (copyNpmBtn) {
    copyNpmBtn.addEventListener("click", () => {
      const cmd = "npm install the-ivory-tower";
      const done = () => {
        const dict = I18N[currentLang] || I18N.en;
        copyNpmBtn.textContent = dict["tools.copied"];
        copyNpmBtn.classList.add("is-copied");
        window.setTimeout(() => {
          copyNpmBtn.textContent = (I18N[currentLang] || I18N.en)["tools.copy"];
          copyNpmBtn.classList.remove("is-copied");
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  applyLanguage(currentLang);
  window.requestAnimationFrame(() => {
    document.documentElement.classList.remove("is-loading");
  });
})();
