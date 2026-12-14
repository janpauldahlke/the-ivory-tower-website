(() => {
  const I18N = {
    en: {
      pageTitle: "The Ivory Tower | Like Google Docs, except the other cursor is your AI",
      skip: "Skip to content",
      "nav.walkthroughs": "Walkthroughs",
      "nav.principles": "How It Works",
      "nav.setup": "First Steps",
      "nav.download": "Download",
      "nav.cta": "Download",

      "hero.eyebrow": "Free · Open Source · Runs on your computer · v0.3.0",
      "hero.title": "Like Google Docs, except the other cursor is your AI.",
      "hero.lead": "Write and edit directly on a fixed, print-ready A4 page alongside your AI. Your own paragraphs stay locked (AI edits appear as suggestions you click to accept), every quote is checked word-for-word against your own PDFs and web sources, and you export to PDF or Word in one click.",
      "hero.ctaDownload": "Download Desktop App",
      "hero.ctaTrailer": "Watch 45s Overview",
      "hero.trust1": "Your paragraphs stay locked",
      "hero.trust2": "Word-for-word verified quotes",
      "hero.trust3": "1-click PDF & Word export",
      "hero.trust4": "macOS, Linux & Windows",

      "trailer.barTitle": "Studio Overview",
      "trailer.barRight": "A4 Page · Sources · Graphics · Review",
      "trailer.playOverlay": "Play 45s Overview",
      "video.fullscreen": "Fullscreen",
      "video.fullscreenAria": "Watch video in fullscreen",

      "note.label": "A NOTE FROM THE AUTHOR",
      "note.body": "<p>My partner of fifteen years is a teacher. Too many of her weekends disappeared into preparing lessons, worksheets, and source packets that had to be factually right and ready to print on Monday morning. Standard AI chats regenerate entire texts every time, introducing subtle drift, made-up numbers, and an endless copy-paste loop.</p><p>So I built a calm paper workbench instead: click directly on the A4 page, edit alongside the AI without it silently rewriting your sentences, keep every quote tied to its saved source, and export straight to PDF or Word.</p>",
      "note.sig": "Hagbard Celine",

      "walk.index": "01 · LIVE WALKTHROUGHS",
      "walk.title": "Three real sessions, right on the page.",
      "walk.lead": "Every video below was recorded directly in the desktop app at 1080p. They show live A4 pages, word-for-word quotes from your library, crisp print graphics, and locked Review mode.",
      "walk.playOverlay": "Play Walkthrough",
      "walk.t1.badge": "DE · Civics · Class 10",
      "walk.t1.title": "Verified Research & Word-for-Word Quotes",
      "walk.t1.sub": "Official sources → Local library → 3-page PDF",
      "walk.t2.badge": "DE · Physics · Class 10",
      "walk.t2.title": "Edit on Paper · Formulas, Graphics & Word",
      "walk.t2.sub": "Math, cycle graphic, 1-click accept & Word export",
      "walk.t3.badge": "EN · Philosophy · Class 12/13",
      "walk.t3.title": "Locked Review Mode & Margin Notes",
      "walk.t3.sub": "Rawls vs. Nozick, locked Review mode & 📌 Notes",

      "prin.index": "02 · HOW IT WORKS",
      "prin.title": "Your sheet, your wording, your sources.",
      "prin.lead": "Regular AI chats rewrite your whole text from scratch on every prompt. The Ivory Tower keeps drafting, source checks, print graphics, and final sign-off calmly separated right on the page.",
      "prin.c1.label": "On the Sheet",
      "prin.c1.title": "Write directly on the A4 sheet",
      "prin.c1.body": "Click any paragraph, table, or formula directly on the A4 page to edit it yourself — the print layout stays rock-solid from first draft to final handout. Your own edits stay locked: AI changes appear as reviewable suggestions you accept with one click, and you can export anytime to print-ready <strong>PDF</strong> or editable <strong>Word</strong>.",
      "prin.c2.label": "Your Library",
      "prin.c2.title": "Your own library, verified quotes",
      "prin.c2.body": "Drop PDFs, Word or LibreOffice files, notes, images, or web research into your local library. Insert verified quotes and images right onto the page — checked word-for-word against your saved original, with zero silent paraphrasing.",
      "prin.c3.label": "Graphics & Review",
      "prin.c3.title": "Crisp print graphics & locked Review mode",
      "prin.c3.body": "Generate readable timelines, charts, process flows, and worksheet exercises that print sharply at any size — never garbled AI-image text. Switch to <strong>Review</strong> mode when you only want feedback: your text is locked, and the AI can only attach non-printing <span class=\"pin-tag\">📌 Note</span> margin comments.",
      "prin.c4.label": "Calm & Self-Contained",
      "prin.c4.title": "Local-first, remembers your style",
      "prin.c4.body": "Everything stays on your computer with zero tracking and no student data required. Optionally let the app remember your course and formatting preferences across sessions — stored strictly on your machine and toggleable anytime. Includes quiet in-app update checks, an opt-in <strong>Report Issue</strong> helper (email to <a href=\"mailto:support@the-ivory-tower.app\">support@the-ivory-tower.app</a>, copy report, or GitHub — nothing is ever sent automatically), and optional AI-Draft / Reviewed footers.",

      "cases.index": "03 · USE CASES",
      "cases.title": "Built for lesson prep, useful on any desk.",
      "cases.lead": "Anywhere you need real sources, consistent page layout, and your own wording intact, the same workflow applies.",
      "cases.c1.title": "Teachers & Lesson Prep",
      "cases.c1.body": "Worksheets, verified primary-source packets, crisp graphics, and grading rubrics, laid out cleanly on A4 for Monday morning.",
      "cases.c2.title": "Students & Academic Writing",
      "cases.c2.body": "Seminar handouts, literature reviews, and term papers grounded in your own PDFs, with verbatim quotes and margin critique.",
      "cases.c3.title": "Tabletop RPGs & Worldbuilding",
      "cases.c3.body": "Campaign dossiers, faction timelines, and printable player handouts, kept consistent across months of sessions in your local library.",
      "cases.c4.title": "Reports & Long-Form Writing",
      "cases.c4.body": "Research briefs, essays, and structured concepts where you co-edit directly on the page and export straight to PDF or Word.",

      "setup.index": "04 · FIRST STEPS",
      "setup.title": "Works with the AI you already use.",
      "setup.lead": "There is no Ivory Tower subscription or account to create. Open the app and connect whichever AI setup fits your desk:",
      "setup.s1.title": "Your existing cloud AI",
      "setup.s1.body": "Connect an API key from <strong>OpenAI</strong>, <strong>Anthropic</strong>, or <strong>OpenRouter</strong> — you only pay your chosen provider for the pages you actually draft.",
      "setup.s2.title": "School, university, or workplace gateway",
      "setup.s2.body": "Point the app to your school, university, or company AI gateway if your institution already provides one.",
      "setup.s3.title": "Free local model on your computer",
      "setup.s3.body": "Run a local model directly on your own computer with <strong>Ollama</strong> or <strong>llama.cpp</strong> — completely offline, with zero ongoing costs.",
      "setup.faq.summary": "Have ChatGPT Plus or Claude Pro, but no API key? Those are separate — here's the 2-minute setup",
      "setup.faq.body": "<p><strong>Why your web subscription won't work directly:</strong> A ChatGPT Plus or Claude Pro plan only covers the browser chat — desktop apps connect through a separate pay-as-you-go API key. There is no second monthly subscription; a typical worksheet costs only a few cents.</p><ol><li>Create a free account at <a href=\"https://openrouter.ai/\" target=\"_blank\" rel=\"noopener noreferrer\">openrouter.ai</a> (one key gives you access to Claude, GPT, Gemini, and open models) and add a small top-up, e.g. €5.</li><li>Open <strong>Keys → Create Key</strong> and copy the key (starts with <code>sk-or-</code>).</li><li>In The Ivory Tower, open <strong>Settings → Models</strong>, paste your key, pick a model, and you're ready to write.</li></ol>",

      "dl.index": "05 · DOWNLOAD · v0.3.0",
      "dl.title": "Download The Ivory Tower.",
      "dl.lead": "Free, self-contained desktop apps hosted on GitHub Releases. Everything needed for print-ready PDF and editable Word export is bundled inside.",
      "dl.mac.sub": "Apple Silicon (M1–M4) · .dmg · 405.8 MiB",
      "dl.mac.desc": "Ready-to-open Mac app. Open the disk image, drag The Ivory Tower into Applications, and start writing.",
      "dl.mac.cta": "Download for macOS",
      "dl.linux.sub": ".deb (256.6 MiB) · .AppImage (317.0 MiB)",
      "dl.linux.desc": "Native .deb installer for Ubuntu/Debian or a portable .AppImage that runs out of the box on Ubuntu 24.04+ and modern distributions.",
      "dl.linux.deb": ".deb (Ubuntu)",
      "dl.linux.appimage": ".AppImage",
      "dl.win.sub": "Windows 10 & 11 · .exe · 344.7 MiB",
      "dl.win.desc": "Standard Windows installer. Double-click to install; everything needed for PDF and Word export is bundled inside.",
      "dl.win.cta": "Download for Windows",
      "dl.meta.notes": "Release notes (v0.3.0)",
      "dl.meta.support": "Need help? support@the-ivory-tower.app",
      "dl.whatsNew.title": "What's new in v0.3.0",
      "dl.whatsNew.list": "<li><strong>Human Library (Fundus) + Local-First Vision Auto-Tagger:</strong> Source-first library view with AND/OR tags, 1-click verbatim passage &amp; image insertion into Galley, and zero-history local $0 vision auto-tagging (plus manual lightbox tag editing when no vision model is active).</li><li><strong>Affirmative Craft Memory (Echo) &amp; Ivory Tower Drawer:</strong> Opt-in cross-session preference memory (zero student PII) and a calm left-sidebar Tower Drawer with real opt-out toggles for Morgue, Echo, and Cache Pilot.</li><li><strong>Runaway Cost Circuit Breaker (<code>dsh-cache-pilot@0.2.0</code>):</strong> Headless KV-cache &amp; spend-velocity guard protecting both cloud APIs and local GPUs from runaway loops.</li><li><strong>Cross-OS Update Notifier &amp; Opt-In Issue Reporting:</strong> Built-in GitHub release update checks and scrubbed opt-in diagnostics.</li>",
      "dl.checksums.summary": "SHA-256 checksums for v0.3.0 installers",
      "dl.checksums.raw": "Download raw SHA256SUMS.txt ↗",
      "dl.checksums.copy": "Copy SHA256SUMS",
      "dl.checksums.copied": "Copied",
      "dl.trust.summary": "First time opening on macOS or Windows? Read this quick note",
      "dl.trust.body": "<p><strong>Why you see a warning:</strong> Apple and Microsoft charge paid developer signing fees (€99+/year) to skip their first-launch gate. Because The Ivory Tower is a free, independent open-source app, our installers are not notarized yet. Every line of source code and the automated GitHub Actions build are public, and checksums are published in <code>SHA256SUMS.txt</code>.</p><ul><li><strong>macOS (Sequoia / Tahoe):</strong> macOS may show <em>\"is damaged and can't be opened\"</em> because of Apple's download quarantine flag (the app is <strong>not</strong> damaged). Drag <strong>Ivory Tower</strong> into Applications, open <em>Terminal</em>, and run once: <code>xattr -cr \"/Applications/Ivory Tower.app\"</code>. Afterwards it opens normally.</li><li><strong>Windows:</strong> On the SmartScreen prompt, click <strong>More info</strong> → <strong>Run anyway</strong>.</li></ul>",
      "dl.trust.clipNote": "Short step-by-step clip for macOS &amp; Windows coming shortly. Stuck on first launch? Email <a href=\"mailto:support@the-ivory-tower.app\">support@the-ivory-tower.app</a>.",

      "devCard.title": "Developers & IT teams",
      "devCard.body": "Explore the 11-module zero-fork architecture, TypeScript contracts & source code.",
      "devCard.arch": "Architecture",
      "devCard.github": "GitHub",

      "footer.tagline": "Co-authoring without surrendering authorship.",
      "footer.arch": "Architecture",
      "footer.releases": "Releases",
      "footer.contact": "Support",
      "footer.legal": "Impressum & Privacy",
      "footer.privacy": "Zero cookies · Zero tracking · Runs locally on your computer",
      "footer.builtOn": "By <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Hagbard Celine</a> · <a href=\"https://github.com/janpauldahlke/the-ivory-tower/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener noreferrer\">AGPL-3.0</a> · <a href=\"llms.txt\">llms.txt</a>"
    },

    de: {
      pageTitle: "The Ivory Tower | Wie Google Docs, nur dass der andere Cursor Ihre KI ist",
      skip: "Zum Inhalt springen",
      "nav.walkthroughs": "Demos",
      "nav.principles": "Wie es funktioniert",
      "nav.setup": "Erste Schritte",
      "nav.download": "Download",
      "nav.cta": "Download",

      "hero.eyebrow": "Kostenlos · Open Source · Läuft auf Ihrem Rechner · v0.3.0",
      "hero.title": "Wie Google Docs, nur dass der andere Cursor Ihre KI ist.",
      "hero.lead": "Schreiben und überarbeiten Sie gemeinsam mit Ihrer KI direkt auf einem festen, druckfertigen A4-Blatt. Eigene Absätze bleiben geschützt (KI-Änderungen erscheinen als Vorschläge zum Anklicken), jedes Zitat wird wortgetreu mit Ihren eigenen PDFs und Webquellen abgeglichen, und mit einem Klick exportieren Sie als PDF oder Word.",
      "hero.ctaDownload": "Desktop-App herunterladen",
      "hero.ctaTrailer": "45s-Überblick ansehen",
      "hero.trust1": "Eigene Absätze bleiben geschützt",
      "hero.trust2": "Wortgetreu geprüfte Zitate",
      "hero.trust3": "1-Klick-Export als PDF & Word",
      "hero.trust4": "macOS, Linux & Windows",

      "trailer.barTitle": "Kurzer Überblick",
      "trailer.barRight": "A4-Blatt · Quellen · Grafiken · Prüfen",
      "trailer.playOverlay": "45s-Überblick abspielen",
      "video.fullscreen": "Vollbild",
      "video.fullscreenAria": "Video im Vollbild ansehen",

      "note.label": "KURZE NOTIZ VOM AUTOR",
      "note.body": "<p>Meine Partnerin ist seit vielen Jahren Lehrerin. Viel zu viele Wochenenden gingen dafür drauf, Arbeitsblätter, Stundenentwürfe und Quellenbögen vorzubereiten, die fachlich stimmen und am Montag druckfertig auf dem Tisch liegen müssen. Normale KI-Chats schreiben bei jeder kleinen Änderung den ganzen Text neu, bauen Fehler ein und kosten am Ende mehr Zeit beim Nachkorrigieren.</p><p>Deshalb habe ich eine ruhige Papier-Oberfläche gebaut: direkt aufs A4-Blatt klicken, gemeinsam überarbeiten ohne stilles Umschreiben, Zitate sauber an die Originalquelle binden und am Ende als PDF oder Word exportieren.</p>",
      "note.sig": "Hagbard Celine",

      "walk.index": "01 · PRAXIS-DEMOS",
      "walk.title": "Drei echte Sitzungen, direkt auf dem A4-Bogen.",
      "walk.lead": "Alle Videos wurden direkt in der Desktop-App in 1080p aufgenommen. Zu sehen sind feste A4-Seiten, wortgetreue Zitate aus der eigenen Bibliothek, klare Druckgrafiken und der gesperrte Prüfmodus.",
      "walk.playOverlay": "Demo abspielen",
      "walk.t1.badge": "DE · Politik · Klasse 10",
      "walk.t1.title": "Geprüfte Recherche & wortgetreue Zitate",
      "walk.t1.sub": "Amtliche Quellen → Lokale Bibliothek → 3-Seiten-PDF",
      "walk.t2.badge": "DE · Physik · Klasse 10",
      "walk.t2.title": "Direkt auf dem Blatt · Formeln, Grafik & Word",
      "walk.t2.sub": "Formeln, Kreislauf-Grafik, 1-Klick-Übernahme & Word",
      "walk.t3.badge": "EN · Philosophie · Klasse 12/13",
      "walk.t3.title": "Geschützter Prüfmodus & Randnotizen",
      "walk.t3.sub": "Rawls vs. Nozick, gesperrter Prüfmodus & 📌 Notizen",

      "prin.index": "02 · WIE ES FUNKTIONIERT",
      "prin.title": "Ihr Blatt, Ihre Formulierung, Ihre Quellen.",
      "prin.lead": "Normale KI-Chats schreiben bei jeder Eingabe den ganzen Text neu. The Ivory Tower hält Entwurf, Quellenabgleich, Druckgrafiken und Freigabe ruhig und übersichtlich direkt auf der Seite auseinander.",
      "prin.c1.label": "Auf dem Bogen",
      "prin.c1.title": "Direkt auf dem A4-Bogen schreiben",
      "prin.c1.body": "Klicken Sie einfach direkt auf einen Absatz, eine Tabelle oder eine Formel auf dem A4-Blatt — das Drucklayout bleibt vom ersten Entwurf bis zum Ausdruck stabil. Eigene Absätze bleiben geschützt: KI-Vorschläge übernehmen Sie mit einem Klick, und Sie exportieren jederzeit als druckfertiges <strong>PDF</strong> oder bearbeitbare <strong>Word-Datei</strong>.",
      "prin.c2.label": "Ihre Bibliothek",
      "prin.c2.title": "Eigene Bibliothek, geprüfte Zitate",
      "prin.c2.body": "Ziehen Sie eigene PDFs, Word- oder LibreOffice-Dateien, Notizen, Bilder oder Web-Recherchen in Ihre lokale Bibliothek. Fügen Sie geprüfte Zitate und Bilder direkt aufs Blatt ein — wortgetreu abgeglichen mit dem gespeicherten Original, ohne stilles Umformulieren.",
      "prin.c3.label": "Grafiken & Prüfen",
      "prin.c3.title": "Klare Druckgrafiken & geschützter Prüfmodus",
      "prin.c3.body": "Erstellen Sie gut lesbare Zeitstrahlen, Diagramme, Abläufe und Zuordnungsaufgaben, die in jeder Größe scharf drucken — ohne verwaschenen KI-Bildtext. Im Modus <strong>Prüfen</strong> bleibt Ihr Text komplett gesperrt: Die KI darf nur nicht druckende <span class=\"pin-tag\">📌 Notizen</span> an den Rand heften.",
      "prin.c4.label": "Ruhig & eigenständig",
      "prin.c4.title": "Lokal gespeichert, merkt sich Ihren Stil",
      "prin.c4.body": "Alles bleibt auf Ihrem Rechner — ohne Tracking und ohne Schülerdaten. Auf Wunsch merkt sich die App Ihre Kurs- und Formatierungsvorlieben über Sitzungen hinweg — strikt auf Ihrem Computer gespeichert und jederzeit abschaltbar. Mit ruhiger Update-Prüfung, freiwilliger <strong>Problem melden</strong>-Hilfe (E-Mail an <a href=\"mailto:support@the-ivory-tower.app\">support@the-ivory-tower.app</a>, Bericht kopieren oder GitHub — nichts wird automatisch gesendet) sowie abschaltbarer KI-Entwurf-/Freigabe-Fußzeile.",

      "cases.index": "03 · EINSATZBEREICHE",
      "cases.title": "Für Unterrichtsvorbereitung gebaut, für andere Texte genauso brauchbar.",
      "cases.lead": "Überall dort, wo verlässliche Quellen, ruhiges A4-Layout und die eigene Formulierung zählen.",
      "cases.c1.title": "Lehrkräfte & Unterricht",
      "cases.c1.body": "Arbeitsblätter, geprüfte Quellenbögen, klare Schaubilder und Erwartungshorizonte im fertigen A4-Format für Montagmorgen.",
      "cases.c2.title": "Studium & Wissenschaft",
      "cases.c2.body": "Seminar-Handouts, Literaturüberblicke und Hausarbeiten auf Basis eigener PDFs, mit wortgetreuen Zitaten und Randnotizen.",
      "cases.c3.title": "Pen-&-Paper-RPGs & Kampagnen",
      "cases.c3.body": "Kampagnen-Dossiers, Zeitstrahlen und druckbare Handouts für Spieler, sauber gesammelt in der lokalen Bibliothek.",
      "cases.c4.title": "Berichte, Konzepte & Sachbuch",
      "cases.c4.body": "Analysen, Essays und strukturierte Konzepte, die Sie direkt auf dem Blatt überarbeiten und als PDF oder Word ausgeben.",

      "setup.index": "04 · ERSTE SCHRITTE",
      "setup.title": "Funktioniert mit dem KI-Modell, das Sie schon nutzen.",
      "setup.lead": "Kein Ivory-Tower-Abo, kein neues Benutzerkonto. App öffnen und den KI-Zugang verbinden, der zu Ihrem Arbeitsplatz passt:",
      "setup.s1.title": "Ihr bestehendes Cloud-KI-Konto",
      "setup.s1.body": "Verbinden Sie einen API-Schlüssel von <strong>OpenAI</strong>, <strong>Anthropic</strong> oder <strong>OpenRouter</strong> — Sie zahlen bei Ihrem Anbieter nur das, was Sie wirklich nutzen.",
      "setup.s2.title": "Schul-, Hochschul- oder Firmenzugang",
      "setup.s2.body": "Nutzen Sie den vorhandenen KI-Zugang Ihrer Schule, Hochschule oder Organisation, falls bereits einer bereitgestellt wird.",
      "setup.s3.title": "Kostenloses lokales Modell auf Ihrem Rechner",
      "setup.s3.body": "Starten Sie ein lokales Modell direkt auf Ihrem eigenen Computer mit <strong>Ollama</strong> oder <strong>llama.cpp</strong> — komplett offline und ohne laufende Kosten.",
      "setup.faq.summary": "Sie nutzen ChatGPT Plus oder Claude Pro, haben aber keinen API-Schlüssel? Das sind zwei getrennte Dinge — 2-Minuten-Anleitung",
      "setup.faq.body": "<p><strong>Warum das Browser-Abo nicht direkt gilt:</strong> Ein ChatGPT-Plus- oder Claude-Pro-Abo gilt nur für den Chat im Browser — Desktop-Apps nutzen einen separaten, verbrauchsabhängigen API-Schlüssel. Das ist kein zweites Monatsabo: Ein Arbeitsblatt kostet meist nur wenige Cent.</p><ol><li>Kostenloses Konto bei <a href=\"https://openrouter.ai/\" target=\"_blank\" rel=\"noopener noreferrer\">openrouter.ai</a> anlegen (ein Schlüssel bündelt Claude, GPT, Gemini und offene Modelle) und z. B. 5 € Guthaben aufladen.</li><li>Unter <strong>Keys → Create Key</strong> einen Schlüssel erstellen und kopieren (beginnt mit <code>sk-or-</code>).</li><li>In The Ivory Tower unter <strong>Einstellungen → Modelle</strong> den Schlüssel einfügen, Modell wählen und loslegen.</li></ol>",

      "dl.index": "05 · DOWNLOAD · v0.3.0",
      "dl.title": "The Ivory Tower herunterladen.",
      "dl.lead": "Kostenlose, eigenständige Desktop-Apps direkt über GitHub Releases. Alles für druckfertiges PDF und bearbeitbares Word ist bereits enthalten.",
      "dl.mac.sub": "Apple Silicon (M1–M4) · .dmg · 405,8 MiB",
      "dl.mac.desc": "Fertige Mac-App: Datei öffnen, The Ivory Tower in den Programme-Ordner ziehen und direkt starten.",
      "dl.mac.cta": "Für macOS laden",
      "dl.linux.sub": ".deb (256,6 MiB) · .AppImage (317,0 MiB)",
      "dl.linux.desc": "Natives .deb-Paket für Ubuntu/Debian oder ein portables .AppImage, das unter Ubuntu 24.04+ und modernen Distributionen direkt läuft.",
      "dl.linux.deb": ".deb (Ubuntu)",
      "dl.linux.appimage": ".AppImage",
      "dl.win.sub": "Windows 10 & 11 · .exe · 344,7 MiB",
      "dl.win.desc": "Klassischer Windows-Installer. Doppelklicken und installieren; alles für PDF- und Word-Export ist bereits dabei.",
      "dl.win.cta": "Für Windows laden",
      "dl.meta.notes": "Release Notes (v0.3.0)",
      "dl.meta.support": "Fragen? support@the-ivory-tower.app",
      "dl.whatsNew.title": "Neu in v0.3.0",
      "dl.whatsNew.list": "<li><strong>Lokale Bibliothek (Fundus) + lokaler Vision-Auto-Tagger:</strong> Quellenorientierte Bibliotheksansicht mit UND/ODER-Tags, 1-Klick-Einfügen wortgetreuer Zitate und Bilder aufs Blatt sowie verlaufsfreies, kostenloses lokales Vision-Auto-Tagging (plus manuelle Tag-Bearbeitung im Lightbox-Dialog ohne Vision-Modell).</li><li><strong>Handwerks-Gedächtnis (Echo) &amp; Ivory-Tower-Seitenleiste:</strong> Freiwilliges, sitzungsübergreifendes Präferenz-Gedächtnis (ohne Schülerdaten) und eine ruhige linke Seitenleiste mit echten Opt-out-Schaltern für Morgue, Echo und Cache Pilot.</li><li><strong>Kosten-Schutzschalter (<code>dsh-cache-pilot@0.2.0</code>):</strong> Headless-KV-Cache- und Ausgaben-Wächter, der sowohl Cloud-APIs als auch lokale GPUs vor Endlosschleifen schützt.</li><li><strong>Plattformübergreifende Update-Prüfung &amp; freiwillige Fehlerberichte:</strong> Eingebaute GitHub-Release-Prüfung und bereinigte, rein freiwillige Diagnoseberichte.</li>",
      "dl.checksums.summary": "SHA-256-Prüfsummen für die v0.3.0-Installer",
      "dl.checksums.raw": "SHA256SUMS.txt direkt laden ↗",
      "dl.checksums.copy": "SHA256SUMS kopieren",
      "dl.checksums.copied": "Kopiert",
      "dl.trust.summary": "Erster Start unter macOS oder Windows? Kurzer Hinweis",
      "dl.trust.body": "<p><strong>Warum diese Meldung erscheint:</strong> Apple und Microsoft verlangen kostenpflichtige Entwickler-Zertifikate (ab 99 €/Jahr), um die Erststart-Sperre zu überspringen. Da The Ivory Tower ein kostenloses, unabhängiges Open-Source-Projekt ist, sind die Installer noch nicht notarisiert. Der gesamte Quellcode und die automatische GitHub-Actions-Build-Pipeline sind öffentlich einsehbar, und alle Prüfsummen liegen in <code>SHA256SUMS.txt</code>.</p><ul><li><strong>macOS (Sequoia / Tahoe):</strong> macOS meldet wegen des Download-Quarantäne-Flags <em>„ist beschädigt und kann nicht geöffnet werden“</em> (die App ist <strong>nicht</strong> beschädigt). Ziehen Sie <strong>Ivory Tower</strong> in den Programme-Ordner, öffnen Sie das <em>Terminal</em> und führen Sie einmalig aus: <code>xattr -cr \"/Applications/Ivory Tower.app\"</code>. Danach startet die App normal.</li><li><strong>Windows:</strong> Im SmartScreen-Hinweis auf <strong>Weitere Informationen</strong> → <strong>Trotzdem ausführen</strong> klicken.</li></ul>",
      "dl.trust.clipNote": "Ein kurzes Schritt-für-Schritt-Video für macOS &amp; Windows folgt in Kürze. Hakt es beim ersten Start? Schreiben Sie gern an <a href=\"mailto:support@the-ivory-tower.app\">support@the-ivory-tower.app</a>.",

      "devCard.title": "Für Entwickler & IT-Teams",
      "devCard.body": "Die 11-Module-Architektur (Zero-Fork), TypeScript-Verträge & den Quellcode ansehen.",
      "devCard.arch": "Architektur",
      "devCard.github": "GitHub",

      "footer.tagline": "Gemeinsam schreiben, ohne den Text aus der Hand zu geben.",
      "footer.arch": "Architektur",
      "footer.releases": "Releases",
      "footer.contact": "Support",
      "footer.legal": "Impressum & Datenschutz",
      "footer.privacy": "Keine Cookies · Kein Tracking · Läuft lokal auf Ihrem Rechner",
      "footer.builtOn": "Von <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Hagbard Celine</a> · <a href=\"https://github.com/janpauldahlke/the-ivory-tower/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener noreferrer\">AGPL-3.0</a> · <a href=\"llms.txt\">llms.txt</a>"
    }
  };

  const DEMOS = {
    "v2-01": {
      src: "assets/videos/v2-01-de-verifiziertes-materialpaket.mp4",
      poster: "assets/posters/v2-01.jpg",
      tag: "Art. 1 & Art. 20 GG",
      en: {
        title: "Verified Research & Word-for-Word Quotes",
        meta: "DE · Civics · Class 10 · 1:33",
        desc: "The app looks up the official text of the German Basic Law (Art. 1 & Art. 20 GG), saves both sources to your local library, pulls the quotes verbatim without silent rewriting, and prepares a complete 3-page lesson packet.",
        highlights: [
          "Guided web research checks that every source and figure actually appears on the page",
          "Primary quotes are inserted verbatim from the saved original with no silent paraphrasing",
          "Ready-to-print 3-page packet: source sheet, student worksheet &amp; teacher guide"
        ]
      },
      de: {
        title: "Geprüfte Recherche & wortgetreue Zitate",
        meta: "DE · Politik · Klasse 10 · 1:33",
        desc: "Die App ruft die amtliche Textfassung von Art. 1 und Art. 20 GG ab, speichert beide Quellen lokal in Ihrer Bibliothek, übernimmt die Zitate wortgetreu ohne Umformulieren und erstellt ein komplettes 3-Seiten-Materialpaket.",
        highlights: [
          "Die Web-Recherche prüft, ob jede Quelle und Zahl wirklich auf der abgerufenen Seite steht",
          "Originalzitate werden wortgetreu aus der gespeicherten Quelle übernommen",
          "Druckfertiges 3-Seiten-Paket: Quellenbogen, Arbeitsblatt &amp; Erwartungshorizont"
        ]
      }
    },
    "v2-02": {
      src: "assets/videos/v2-02-de-physik-direkt-aufs-papier.mp4",
      poster: "assets/posters/v2-02.jpg",
      tag: "Physics · PDF & Word",
      en: {
        title: "Edit on Paper · Formulas, Graphics & Word",
        meta: "DE · Physics · Class 10 · 2:08",
        desc: "A Class 10 physics heat-pump worksheet with clean math formulas and a crisp cycle graphic. Click directly on the page to edit in your own hand, accept an AI suggestion with one click, and export both print-ready PDF and editable Word.",
        highlights: [
          "Clean math formulas and a sharp, print-ready heat-pump cycle graphic",
          "Click directly on the sheet to edit your own sentences without the AI overwriting them",
          "One-click proposal review, personal sign-off footer &amp; editable Word export"
        ]
      },
      de: {
        title: "Direkt auf dem Blatt · Formeln, Grafik & Word",
        meta: "DE · Physik · Klasse 10 · 2:08",
        desc: "Ein Physik-Arbeitsblatt (Klasse 10) zur Wärmepumpe mit sauber gesetzten Formeln und klarem Kreislauf-Schaubild. Direkt auf dem A4-Bogen selbst bearbeiten, KI-Vorschlag per Klick übernehmen und als PDF sowie Word-Datei exportieren.",
        highlights: [
          "Sauber gesetzte Formeln und eine gestochen scharfe Kreislauf-Grafik für den Druck",
          "Direkt aufs Blatt klicken und selbst umschreiben, ohne dass die KI eigene Sätze überschreibt",
          "1-Klick-Übernahme von Vorschlägen, bewusste Freigabe &amp; editierbare Word-Datei"
        ]
      }
    },
    "v2-03": {
      src: "assets/videos/v2-03-en-philosophy-peer-review.mp4",
      poster: "assets/posters/v2-03.jpg",
      tag: "Review Mode · 📌 Notes",
      en: {
        title: "Locked Review Mode & Margin Notes",
        meta: "EN · Philosophy · Class 12/13 · 2:01",
        desc: "Building a Class 12/13 Political Philosophy seminar packet comparing Rawls and Nozick, then switching to locked <strong>Review</strong> mode so the AI critiques argument sharpness and pacing via non-printing 📌 margin notes without altering a single word.",
        highlights: [
          "Two-page seminar packet with comparison table, concept graphic &amp; grading rubric",
          "Locked <strong>Review</strong> mode blocks edits so the AI leaves non-printing 📌 margin notes only",
          "Read and resolve feedback right on the page, then export to PDF &amp; Word"
        ]
      },
      de: {
        title: "Geschützter Prüfmodus & Randnotizen",
        meta: "EN · Philosophie · Klasse 12/13 · 2:01",
        desc: "Ein englischsprachiges Seminar-Paket zu Rawls vs. Nozick. Im Modus <strong>Prüfen</strong> sind alle Textänderungen gesperrt: Die KI heftet nur nicht druckende 📌-Randnotizen direkt an die betroffenen Abschnitte.",
        highlights: [
          "Zweiseitiges Seminar-Paket mit Vergleichstabelle, Schaubild &amp; Bewertungsraster",
          "Der Modus <strong>Prüfen</strong> sperrt Änderungen, sodass die KI nur 📌-Randnotizen hinterlässt",
          "Hinweise direkt auf dem Blatt lesen &amp; abhaken, danach Export als PDF &amp; Word"
        ]
      }
    }
  };

  let currentLang = detectInitialLang();
  let currentDemo = currentLang === "en" ? "v2-03" : "v2-01";
  let userPickedDemo = false;

  const trailerVideo = document.getElementById("trailer-video");
  const trailerOverlay = document.getElementById("trailer-play-overlay");
  const trailerPlayBtn = document.getElementById("trailer-play-btn");
  const trailerFsBtn = document.getElementById("trailer-fs-btn");
  const watchTrailerBtn = document.getElementById("watch-trailer-btn");

  const walkVideo = document.getElementById("walk-video");
  const walkOverlay = document.getElementById("walk-play-overlay");
  const walkPlayBtn = document.getElementById("walk-play-btn");
  const walkFsBtn = document.getElementById("walk-fs-btn");
  const walkPanel = document.getElementById("walk-panel");
  const walkTabs = Array.from(document.querySelectorAll(".walk-tab"));
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));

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

    if (trailerFsBtn) trailerFsBtn.setAttribute("aria-label", dict["video.fullscreenAria"]);
    if (walkFsBtn) walkFsBtn.setAttribute("aria-label", dict["video.fullscreenAria"]);

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });

    // Show an English-UI poster on the hero trailer in EN, German-UI poster in DE
    if (trailerVideo && trailerVideo.paused && trailerVideo.currentTime === 0) {
      trailerVideo.setAttribute(
        "poster",
        lang === "en" ? "assets/posters/v2-03.jpg" : "assets/posters/trailer.jpg"
      );
    }

    // Auto-select the matching language walkthrough unless the user already picked one
    if (!userPickedDemo) {
      const preferredDemo = lang === "en" ? "v2-03" : "v2-01";
      if (currentDemo !== preferredDemo) {
        selectDemo(preferredDemo);
      } else {
        renderDemoText(currentDemo);
      }
    } else {
      renderDemoText(currentDemo);
    }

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

  function tryWebkitEnterFullscreen(video) {
    if (typeof video.webkitEnterFullscreen !== "function") return false;
    try {
      video.webkitEnterFullscreen();
      return true;
    } catch (_) {
      // On iOS Safari, calling webkitEnterFullscreen before HAVE_METADATA throws InvalidStateError.
      video.addEventListener(
        "loadedmetadata",
        () => {
          try {
            video.webkitEnterFullscreen();
          } catch (_) {
            // ignore if user left gesture window
          }
        },
        { once: true }
      );
      return false;
    }
  }

  function enterNativeFullscreen(video, overlay, otherVideo) {
    if (otherVideo && !otherVideo.paused) otherVideo.pause();
    if (overlay) overlay.classList.add("is-hidden");

    // Start playback without awaiting so the browser preserves user activation for fullscreen.
    if (video.paused) {
      video.play().catch(() => {});
    }

    if (typeof video.requestFullscreen === "function") {
      const req = video.requestFullscreen();
      if (req && typeof req.catch === "function") {
        req.catch(() => {
          tryWebkitEnterFullscreen(video);
        });
      }
    } else if (typeof video.webkitEnterFullscreen === "function") {
      tryWebkitEnterFullscreen(video);
    } else if (typeof video.webkitRequestFullscreen === "function") {
      try {
        video.webkitRequestFullscreen();
      } catch (_) {
        // ignore
      }
    }
  }

  function bindVideoControls(video, overlay, playBtn, fsBtn, otherVideo) {
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (otherVideo && !otherVideo.paused) otherVideo.pause();
        overlay.classList.add("is-hidden");
        video.play().catch(() => {});
      });
    }

    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        enterNativeFullscreen(video, overlay, otherVideo);
      });
    }

    video.addEventListener("play", () => {
      if (otherVideo && !otherVideo.paused) otherVideo.pause();
      overlay.classList.add("is-hidden");
    });

    video.addEventListener("ended", () => {
      overlay.classList.remove("is-hidden");
    });
  }

  bindVideoControls(trailerVideo, trailerOverlay, trailerPlayBtn, trailerFsBtn, walkVideo);
  bindVideoControls(walkVideo, walkOverlay, walkPlayBtn, walkFsBtn, trailerVideo);

  if (watchTrailerBtn) {
    watchTrailerBtn.addEventListener("click", () => {
      document.getElementById("trailer-stage").scrollIntoView({ behavior: "smooth", block: "center" });
      if (!walkVideo.paused) walkVideo.pause();
      trailerOverlay.classList.add("is-hidden");
      trailerVideo.play().catch(() => {});
    });
  }

  walkTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      userPickedDemo = true;
      selectDemo(tab.dataset.demo);
    });
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const copySha256Btn = document.getElementById("copy-sha256-btn");
  if (copySha256Btn) {
    const SHA256SUMS_RAW = [
      "252a4059c18f0a11ce7ee0f552be7bcb2ad9107db6d164f9058908cfef7667dc  IvoryTower-0.3.0-linux-x86_64.AppImage",
      "ddf960bd6abe0ac859581579e95a5279bd12c2a4db34bb79989a2ad9de32c415  IvoryTower-0.3.0-linux-amd64.deb",
      "5aece5394da92aa2a80304c371277fec72de595f37b8f2e53b2c9a385fafa41c  IvoryTower-0.3.0-mac-arm64.dmg",
      "71da2666e8f7997d8bb903ec60b53e9b728af792ddedf6f00cd60edf7642944a  IvoryTower-0.3.0-win-x64.exe"
    ].join("\n");

    copySha256Btn.addEventListener("click", () => {
      const done = () => {
        const dict = I18N[currentLang] || I18N.en;
        copySha256Btn.textContent = dict["dl.checksums.copied"];
        window.setTimeout(() => {
          copySha256Btn.textContent = (I18N[currentLang] || I18N.en)["dl.checksums.copy"];
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SHA256SUMS_RAW).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  // Initialize language & demo, then fade in cleanly (zero FOUC / language flash)
  applyLanguage(currentLang);
  selectDemo(currentDemo);
  window.requestAnimationFrame(() => {
    document.documentElement.classList.remove("is-loading");
  });
})();
