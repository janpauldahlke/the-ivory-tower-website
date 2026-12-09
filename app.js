(() => {
  const I18N = {
    en: {
      pageTitle: "The Ivory Tower — Co-authoring without surrendering authorship",
      skip: "Skip to content",
      "nav.walkthroughs": "Walkthroughs",
      "nav.principles": "How It Works",
      "nav.setup": "Setup & Models",
      "nav.download": "Download",
      "nav.cta": "Download",

      "hero.eyebrow": "OPEN-SOURCE CO-AUTHORING STUDIO · AGPL-3.0 · v0.2.8",
      "hero.title": "Co-authoring without surrendering authorship.",
      "hero.lead": "A paper-first writing, research, and diagram studio for teachers, academics, and serious writers. Edit directly on print-ready pages, keep every quote verified, and stay in full control of your words.",
      "hero.ctaDownload": "Download Desktop App",
      "hero.ctaTrailer": "Watch 45s Trailer",
      "hero.trust1": "Free & AGPL-3.0 Open Source",
      "hero.trust2": "macOS, Linux & Windows",
      "hero.trust3": "Your Own AI Model (Local or Cloud)",
      "hero.trust4": "Zero Tracking & No Student Data",

      "trailer.barTitle": "Studio Overview Trailer",
      "trailer.barRight": "Paper · Sources · Diagrams · Peer Review",
      "trailer.playOverlay": "Play 45s Trailer",

      "walk.index": "01 — LIVE WALKTHROUGHS",
      "walk.title": "Three real sessions, right on the page.",
      "walk.lead": "Every demo below is captured directly from the desktop studio in 1080p — showing print-ready pages, verified primary sources, clean diagrams, and strict peer review.",
      "walk.playOverlay": "Play Walkthrough",
      "walk.t1.badge": "DE · Civics · Class 10",
      "walk.t1.title": "Verified Research & Word-for-Word Quotes",
      "walk.t1.sub": "Official sources → Local library → 3-page PDF",
      "walk.t2.badge": "DE · Physics · Class 10",
      "walk.t2.title": "Edit on Paper · Formulas, Diagrams & Word",
      "walk.t2.sub": "Math, cycle diagram, 1-click accept & Word export",
      "walk.t3.badge": "EN · Philosophy · Class 12/13",
      "walk.t3.title": "Strict Peer Review & Margin Notes",
      "walk.t3.sub": "Rawls vs. Nozick, locked Review mode & 📌 Notes",

      "prin.index": "02 — HOW IT PROTECTS YOUR WORK",
      "prin.title": "A real desk, never a text factory.",
      "prin.lead": "Standard chat tools treat documents like disposable text streams. The Ivory Tower separates drafting, source checking, diagrams, and final sign-off into clear steps that stay in your hands.",
      "prin.c1.label": "On the Page",
      "prin.c1.title": "Edit directly on the page — no silent rewrites",
      "prin.c1.body": "When an AI regenerates a whole document, it quietly drifts and rewrites sentences you already nailed. Here you click any paragraph, table, or formula directly on the A4 sheet to edit it yourself. Your text stays locked: AI suggestions appear next to the block and only apply if you click <strong>Accept</strong>. Export anytime to print-ready <strong>PDF</strong> or editable <strong>Word</strong>.",
      "prin.c2.label": "Sources & Quotes",
      "prin.c2.title": "Verified sources and word-for-word quotes",
      "prin.c2.body": "Search the web or drop your own PDFs, Word documents, notes, and images into your local library. Primary quotes are pulled verbatim from the saved original and checked automatically — catching silent paraphrasing or invented numbers before you ever print.",
      "prin.c3.label": "Diagrams & Review",
      "prin.c3.title": "Crisp diagrams and strict peer review",
      "prin.c3.body": "Build sharp timelines, charts, process diagrams, and worksheet exercises that print cleanly with readable labels — never garbled AI image text. Switch to <strong>Review</strong> mode when you want critique: the AI attaches non-printing <span class=\"pin-tag\">📌 Note</span> margin comments right onto your sheet without changing a single word.",
      "prin.c4.label": "Privacy & Trust",
      "prin.c4.title": "EU AI Act labeling & full control over your data",
      "prin.c4.body": "Your courses and documents stay on your own computer, with no student data ever required. Built with <strong>EU AI Act</strong> transparency in mind, AI-assisted sheets carry an honest <strong>AI Draft</strong> footer until you personally review and sign them off — and for private projects, you can turn the footer off anytime.",

      "note.label": "A NOTE FROM THE AUTHOR",
      "note.body": "<p>My partner of fifteen years is a teacher. Too many of her weekends disappeared into preparing lessons, worksheets, and source packets that had to be factually accurate and ready to hand out on Monday morning. Standard AI chats regenerate entire texts every time — introducing subtle drift, hallucinations, and an endless copy-paste loop.</p><p>So I built a paper workbench instead — a desk where you click directly on the page, co-edit naturally without the AI quietly rewriting your sentences, keep every quote tied to its real source, and export straight to print-ready PDF or editable Word. The honest short version? She didn't ask for a big engineering project. I built it so we'd get our weekends back.</p>",
      "note.sig": "— Jan Paul Dahlke",
      "note.support": "☕ Buy me a coffee on Ko-fi ↗",

      "cases.index": "03 — BEYOND THE CLASSROOM",
      "cases.title": "Built for lesson prep — at home on any desk.",
      "cases.lead": "Whenever a project needs real sources, clean page layout, and your own voice intact, the same workbench fits naturally.",
      "cases.c1.title": "Teachers & Lesson Prep",
      "cases.c1.body": "Worksheets, verified primary-source packets, diagrams, and grading rubrics — formatted to A4 and ready for Monday morning.",
      "cases.c2.title": "Students & Academic Writing",
      "cases.c2.body": "Seminar handouts, literature reviews, and term papers grounded in your own PDFs, with word-for-word quotes and strict margin critique.",
      "cases.c3.title": "Tabletop RPGs & Worldbuilding",
      "cases.c3.body": "Campaign dossiers, faction timelines, and printable player handouts — kept consistent across months of sessions in your local archive.",
      "cases.c4.title": "Reports & Long-Form Writing",
      "cases.c4.body": "Research briefs, essays, and structured concepts where you co-edit directly on the page and export straight to PDF or Word.",

      "setup.index": "04 — GETTING STARTED",
      "setup.title": "Connect your own AI model in one minute.",
      "setup.lead": "There is no Ivory Tower subscription or cloud account. You choose which AI model powers your desk — either a cloud provider via your own API key, a school/university endpoint, or a private local model on your own computer.",
      "setup.s1.title": "Install & open the app",
      "setup.s1.body": "Download the installer for macOS, Linux, or Windows below and launch The Ivory Tower. No terminal or extra setup is required.",
      "setup.s2.title": "Add your API key in Settings → Models",
      "setup.s2.body": "Open the gear icon (<strong>Settings → Models</strong>) and paste an API key from OpenRouter, OpenAI, Anthropic, or your institution — or point it to a local model running on your machine (e.g. Ollama or llama.cpp).",
      "setup.s3.title": "Create a course & start writing",
      "setup.s3.body": "Create your first course folder, drop in any source texts or PDFs you want to work with, and start co-authoring directly on the page.",

      "dl.index": "05 — DOWNLOAD · v0.2.8",
      "dl.title": "Download The Ivory Tower.",
      "dl.lead": "Free, self-contained desktop apps hosted on GitHub Releases. Everything you need for layout and PDF export is already built in.",
      "dl.mac.sub": "Apple Silicon (M1–M4) · .dmg · 405 MB",
      "dl.mac.desc": "Ready-to-open Mac app. Open the installer, drag The Ivory Tower to Applications, and start writing right away.",
      "dl.mac.cta": "Download for macOS",
      "dl.linux.sub": "Portable AppImage · 338 MB",
      "dl.linux.desc": "Single portable file for Linux desktops. No package manager or extra dependencies needed — just launch and write.",
      "dl.linux.cta": "Download for Linux",
      "dl.win.sub": "Windows 10 & 11 · .exe · 345 MB",
      "dl.win.desc": "Standard Windows installer — double-click to install. Everything required for PDF and Word export is bundled inside.",
      "dl.win.cta": "Download for Windows",
      "dl.meta.notes": "Release notes (v0.2.8)",
      "dl.trust.summary": "First time opening on macOS or Windows? Read this quick note",
      "dl.trust.body": "<p><strong>Why you see a warning:</strong> Apple and Microsoft require paid developer signing certificates (€99+/year) to skip their first-launch gate. Because The Ivory Tower is a free, independent AGPL-3.0 open-source project, our installers are not yet notarized — every line of source code and the automated GitHub Actions build pipeline are 100% public and inspectable, and checksums are published in <code>SHA256SUMS.txt</code>.</p><ul><li><strong>macOS (Sequoia / Tahoe):</strong> macOS displays <em>\"is damaged and can't be opened\"</em> due to Apple's download quarantine flag (the app is <strong>not</strong> damaged). Drag <strong>Ivory Tower</strong> into Applications, open <em>Terminal</em>, and run once: <code>xattr -cr \"/Applications/Ivory Tower.app\"</code> — then open normally.</li><li><strong>Windows:</strong> On the SmartScreen prompt, click <strong>More info</strong> → <strong>Run anyway</strong>.</li></ul>",
      "dl.support.title": "Free & AGPL-3.0 Open Source",
      "dl.support.sub": "If The Ivory Tower saves you time, you can support independent development with a coffee.",
      "dl.dev.title": "For Developers",
      "dl.dev.sub": "Install the TypeScript contracts or inspect the open-source monorepo.",
      "dl.dev.copy": "Copy",
      "dl.dev.copied": "Copied",
      "dl.dev.github": "Source on GitHub",

      "arch.index": "06 — UNDER THE HOOD",
      "arch.title": "Ten composable organs. Open architecture.",
      "arch.lead": "For developers and IT teams: The Ivory Tower extends DeepSeek Harness (<code>dsh</code>) strictly through public plugin seams — keeping KV-cache hit rates above 91% and every course stored in plain local folders.",
      "arch.link": "Read the full architecture & TypeScript contracts on GitHub",
      "arch.contrib.title": "Want to contribute?",
      "arch.contrib.body": "Start with the <a href=\"https://github.com/janpauldahlke/the-ivory-tower#studio-laws\" target=\"_blank\" rel=\"noopener noreferrer\">Studio Laws &amp; Quickstart</a> in <code>README.md</code>, explore the 10 packages under <code>packages/</code>, and run <code>pnpm run ci</code> to verify all tests and bundle conformance before opening a PR or issue.",
      "arch.r1.k": "Shell & Desktop",
      "arch.r1.v": "Self-contained Electron desktop app + Paper & Ink workspace organized by Courses (<code>~/IvoryTower/Courses/</code>).",
      "arch.r2.k": "Control & Memory",
      "arch.r2.v": "<code>Plan · Build · Review</code> posture guard (<code>dsh-regisseur</code>) + EN/DE language-preserving session compaction.",
      "arch.r3.k": "Page & Plates",
      "arch.r3.v": "Local Typst A4/Letter proofing (<code>origin: 'human'</code> proposal lock), <code>.PDF</code> &amp; <code>.DOCX</code> export, and deterministic SVG plates.",
      "arch.r4.k": "Knowledge & Archive",
      "arch.r4.v": "SSRF-guarded Web Missions + local SQLite FTS5 &amp; SHA-256 vault (<code>dsh-fundus</code>) with <code>passageId</code> quote hydration.",
      "arch.r5.k": "Editorial Journal",
      "arch.r5.v": "Zero-prompt-token SHA-256 hash-chained journal (<code>dsh-morgue</code> / <code>ledger.jsonl</code>) + <code>eu-ai-draft</code> → <code>eu-ai-reviewed</code> sign-off.",

      "footer.tagline": "Co-authoring without surrendering authorship.",
      "footer.support": "Support (Ko-fi)",
      "footer.releases": "Releases",
      "footer.license": "AGPL-3.0 License",
      "footer.legal": "Impressum & Privacy",
      "footer.privacy": "Zero cookies · Zero tracking · Zero third-party requests",
      "footer.builtOn": "By <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Jan Paul Dahlke</a> · <a href=\"https://github.com/janpauldahlke/the-ivory-tower/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener noreferrer\">AGPL-3.0</a> · <a href=\"llms.txt\">llms.txt</a>"
    },

    de: {
      pageTitle: "The Ivory Tower — Gemeinsam schreiben, ohne die Autorschaft aus der Hand zu geben",
      skip: "Zum Inhalt springen",
      "nav.walkthroughs": "Praxis-Demos",
      "nav.principles": "Funktionsweise",
      "nav.setup": "Einrichtung",
      "nav.download": "Download",
      "nav.cta": "Download",

      "hero.eyebrow": "OPEN-SOURCE-SCHREIBSTUDIO · AGPL-3.0 · v0.2.8",
      "hero.title": "Gemeinsam schreiben, ohne die Autorschaft aus der Hand zu geben.",
      "hero.lead": "Ein papierbasiertes Schreib-, Recherche- und Grafikstudio für Lehrkräfte, Wissenschaft und seriöses Arbeiten. Direkt auf druckfertigen Seiten schreiben, Quellen verlässlich prüfen und jederzeit die volle Kontrolle über den eigenen Text behalten.",
      "hero.ctaDownload": "Desktop-App herunterladen",
      "hero.ctaTrailer": "45s-Trailer ansehen",
      "hero.trust1": "Kostenlos & AGPL-3.0 Open Source",
      "hero.trust2": "macOS, Linux & Windows",
      "hero.trust3": "Eigenes KI-Modell (lokal oder Cloud)",
      "hero.trust4": "Kein Tracking & keine Schülerdaten",

      "trailer.barTitle": "Studio-Trailer im Überblick",
      "trailer.barRight": "Papier · Quellen · Schaubilder · Lektorat",
      "trailer.playOverlay": "45s-Trailer abspielen",

      "walk.index": "01 — PRAXIS-DEMOS",
      "walk.title": "Drei echte Sitzungen, direkt auf dem A4-Bogen.",
      "walk.lead": "Jede Demo unten wurde direkt aus der Desktop-App in 1080p aufgenommen — mit druckfertigen Bögen, geprüften Primärquellen, klaren Schaubildern und striktem Lektorat.",
      "walk.playOverlay": "Demo abspielen",
      "walk.t1.badge": "DE · Politik · Klasse 10",
      "walk.t1.title": "Geprüfte Recherche & wortgetreue Zitate",
      "walk.t1.sub": "Amtliche Quellen → Lokale Bibliothek → 3-Seiten-PDF",
      "walk.t2.badge": "DE · Physik · Klasse 10",
      "walk.t2.title": "Direkt auf dem Blatt · Formeln, Schaubild & Word",
      "walk.t2.sub": "Mathe-Formeln, Kreislauf-Grafik, 1-Klick-Übernahme & Word",
      "walk.t3.badge": "EN · Philosophie · Klasse 12/13",
      "walk.t3.title": "Striktes Lektorat & Randnotizen",
      "walk.t3.sub": "Rawls vs. Nozick, geschützter Prüfmodus & 📌 Notizen",

      "prin.index": "02 — SO SCHÜTZT ES IHRE ARBEIT",
      "prin.title": "Ein echter Schreibtisch, keine Textfabrik.",
      "prin.lead": "Übliche Chat-Oberflächen behandeln Dokumente wie Wegwerf-Texte. The Ivory Tower trennt Schreiben, Quellenprüfung, Schaubilder und Freigabe in klare, überschaubare Schritte.",
      "prin.c1.label": "Auf dem Bogen",
      "prin.c1.title": "Direkt auf dem Blatt schreiben — kein stilles Umschreiben",
      "prin.c1.body": "Wenn eine KI ein ganzes Dokument neu ausgibt, schleicht sich schleichender Drift ein und gute Sätze werden still verändert. Hier klicken Sie direkt auf jeden Absatz, jede Tabelle oder Formel auf dem A4-Bogen. Ihr Text bleibt geschützt: KI-Vorschläge erscheinen direkt am Abschnitt und greifen erst per Klick auf <strong>Übernehmen</strong>. Export jederzeit als <strong>PDF</strong> oder <strong>Word</strong>.",
      "prin.c2.label": "Quellen & Zitate",
      "prin.c2.title": "Geprüfte Quellen und wortgetreue Zitate",
      "prin.c2.body": "Recherchieren Sie gezielt im Web oder legen Sie eigene PDFs, Word-Dateien, Notizen und Bilder in Ihrer lokalen Bibliothek ab. Originalzitate werden wortgetreu aus der gespeicherten Quelle übernommen und automatisch abgeglichen — so werden stilles Umformulieren oder erfundene Zahlen vor dem Druck abgefangen.",
      "prin.c3.label": "Grafiken & Lektorat",
      "prin.c3.title": "Klare Schaubilder und striktes Lektorat",
      "prin.c3.body": "Erstellen Sie gestochen scharfe Zeitstrahlen, Diagramme, Kreisläufe und Arbeitsblatt-Aufgaben mit sauber lesbarer Beschriftung — ganz ohne verzerrten KI-Bildtext. Im Modus <strong>Prüfen (Lektorat)</strong> heftet die KI nicht druckende <span class=\"pin-tag\">📌 Notizen</span> direkt an Ihr Blatt, ohne ein einziges Wort zu verändern.",
      "prin.c4.label": "Datenschutz & Transparenz",
      "prin.c4.title": "EU-AI-Act-Kennzeichnung & volle Datenkontrolle",
      "prin.c4.body": "Ihre Kurse und Dokumente bleiben auf Ihrem eigenen Computer; Schülerdaten werden nie benötigt. Mit Blick auf die <strong>EU-AI-Act-Kennzeichnungspflicht</strong> tragen KI-gestützte Bögen ehrlich den Hinweis <strong>KI-Entwurf</strong>, bis Sie sie persönlich prüfen und freigeben — für private Projekte lässt sich die Fußzeile jederzeit abschalten.",

      "note.label": "EINE KURZE NOTIZ VOM AUTOR",
      "note.body": "<p>Meine Partnerin ist seit vielen Jahren Lehrerin — und viel zu viele Wochenenden gingen dafür drauf, Arbeitsblätter, Stundenentwürfe und Quellenbögen vorzubereiten, die fachlich stimmen und am Montag druckfertig auf dem Tisch liegen müssen. Normale KI-Chats generieren bei jeder Änderung ganze Texte neu — dabei schleichen sich Drift, Halluzinationen und eine endlose Kopier-Schleife ein.</p><p>Also habe ich stattdessen einen Papier-Schreibtisch gebaut: direkt auf das Blatt klicken, natürlich gemeinsam redigieren ohne stilles Umschreiben, Zitate sauber belegen und am Ende direkt als druckfertiges PDF oder editierbare Word-Datei exportieren. Die ehrliche Kurzfassung? Sie hat kein großes Technikprojekt bestellt — ich habe es gebaut, damit wir unsere Wochenenden zurückbekommen.</p>",
      "note.sig": "— Jan Paul Dahlke",
      "note.support": "☕ Kaffee auf Ko-fi spendieren ↗",

      "cases.index": "03 — WOFÜR ES GENUTZT WIRD",
      "cases.title": "Für den Unterricht gebaut — vielseitig auf jedem Schreibtisch.",
      "cases.lead": "Überall dort, wo echte Quellen, sauberes Seitenlayout und die eigene Stimme zählen, funktioniert derselbe Arbeitsplatz.",
      "cases.c1.title": "Lehrkräfte & Unterricht",
      "cases.c1.body": "Arbeitsblätter, geprüfte Quellenbögen, Schaubilder und Erwartungshorizonte — direkt im A4-Format für Montagmorgen.",
      "cases.c2.title": "Studium & Wissenschaft",
      "cases.c2.body": "Seminar-Handouts, Literaturüberblicke und Hausarbeiten auf Basis eigener PDFs — mit wortgetreuen Zitaten und präzisem Lektorat.",
      "cases.c3.title": "Pen-&-Paper-RPGs & Kampagnen",
      "cases.c3.body": "Kampagnen-Dossiers, Zeitstrahlen und druckbare Handouts für Spieler — über Monate hinweg konsistent im lokalen Archiv.",
      "cases.c4.title": "Berichte, Konzepte & Sachbuch",
      "cases.c4.body": "Analysen, Essays und strukturierte Konzepte, die Sie direkt auf dem Blatt redigieren und als PDF oder Word exportieren.",

      "setup.index": "04 — ERSTE SCHRITTE",
      "setup.title": "In einer Minute mit Ihrem KI-Modell verbinden.",
      "setup.lead": "Es gibt kein Ivory-Tower-Abo und kein Benutzerkonto. Sie entscheiden selbst, welches KI-Modell Ihren Schreibtisch antreibt — per eigenem API-Schlüssel, über einen Schul- oder Hochschulzugang oder mit einem lokalen Modell auf Ihrem eigenen Rechner.",
      "setup.s1.title": "App installieren & öffnen",
      "setup.s1.body": "Laden Sie unten die passende Version für macOS, Linux oder Windows herunter und starten Sie The Ivory Tower. Kein Terminal und keine Zusatzprogramme nötig.",
      "setup.s2.title": "API-Schlüssel unter Einstellungen → Modelle eintragen",
      "setup.s2.body": "Öffnen Sie das Zahnrad-Symbol (<strong>Einstellungen → Modelle</strong>) und fügen Sie Ihren Schlüssel von OpenRouter, OpenAI, Anthropic oder Ihrer Einrichtung ein — oder verbinden Sie ein lokales Modell (z. B. Ollama oder llama.cpp).",
      "setup.s3.title": "Kurs anlegen & losschreiben",
      "setup.s3.body": "Legen Sie Ihren ersten Kursordner an, ziehen Sie gewünschte Quellentexte oder PDFs hinein und arbeiten Sie direkt auf dem fertigen A4-Bogen.",

      "dl.index": "05 — DOWNLOAD · v0.2.8",
      "dl.title": "The Ivory Tower herunterladen.",
      "dl.lead": "Kostenlose, eigenständige Desktop-Apps direkt über GitHub Releases. Alles für Satz, Schaubilder und PDF-Export ist bereits eingebaut.",
      "dl.mac.sub": "Apple Silicon (M1–M4) · .dmg · 405 MB",
      "dl.mac.desc": "Fertige Mac-App: Datei öffnen, The Ivory Tower in den Programme-Ordner ziehen und direkt losschreiben.",
      "dl.mac.cta": "Für macOS laden",
      "dl.linux.sub": "Portables AppImage · 338 MB",
      "dl.linux.desc": "Eine einzelne portable Datei für Linux-Desktops — ohne Paketmanager oder Zusatzinstallation einfach starten.",
      "dl.linux.cta": "Für Linux laden",
      "dl.win.sub": "Windows 10 & 11 · .exe · 345 MB",
      "dl.win.desc": "Klassischer Windows-Installer — doppelklicken und installieren. Alles für PDF- und Word-Export ist bereits enthalten.",
      "dl.win.cta": "Für Windows laden",
      "dl.meta.notes": "Release Notes (v0.2.8)",
      "dl.trust.summary": "Erster Start unter macOS oder Windows? Kurzer Hinweis",
      "dl.trust.body": "<p><strong>Warum diese Meldung erscheint:</strong> Apple und Microsoft verlangen kostenpflichtige Entwickler-Zertifikate (ab 99 €/Jahr), um die Erststart-Sperre zu überspringen. Da The Ivory Tower ein kostenloses, unabhängiges AGPL-3.0-Open-Source-Projekt ist, sind die Installer noch nicht notarisiert – der gesamte Quellcode sowie die automatische GitHub-Actions-Build-Pipeline sind zu 100 % öffentlich einsehbar, und alle Prüfsummen liegen in <code>SHA256SUMS.txt</code>.</p><ul><li><strong>macOS (Sequoia / Tahoe):</strong> macOS meldet wegen des Download-Quarantäne-Flags <em>„ist beschädigt und kann nicht geöffnet werden“</em> (die App ist <strong>nicht</strong> beschädigt). Ziehen Sie <strong>Ivory Tower</strong> in den Programme-Ordner, öffnen Sie das <em>Terminal</em> und führen Sie einmalig aus: <code>xattr -cr \"/Applications/Ivory Tower.app\"</code> – danach normal starten.</li><li><strong>Windows:</strong> Im SmartScreen-Hinweis auf <strong>Weitere Informationen</strong> → <strong>Trotzdem ausführen</strong> klicken.</li></ul>",
      "dl.support.title": "Kostenlos & AGPL-3.0 Open Source",
      "dl.support.sub": "Wenn The Ivory Tower Ihnen Zeit spart, können Sie die unabhängige Entwicklung gern mit einem Kaffee unterstützen.",
      "dl.dev.title": "Für Entwickler",
      "dl.dev.sub": "TypeScript-Verträge installieren oder das Open-Source-Monorepo ansehen.",
      "dl.dev.copy": "Kopieren",
      "dl.dev.copied": "Kopiert",
      "dl.dev.github": "Quellcode auf GitHub",

      "arch.index": "06 — UNTER DER HAUBE",
      "arch.title": "Zehn modulare Bausteine. Offene Architektur.",
      "arch.lead": "Für Entwickler und IT-Teams: The Ivory Tower erweitert DeepSeek Harness (<code>dsh</code>) ausschließlich über öffentliche Plugin-Schnittstellen — mit über 91 % KV-Cache-Trefferquote und lokaler Kurs-Ablage.",
      "arch.link": "Vollständige Architektur & TypeScript-Verträge auf GitHub lesen",
      "arch.contrib.title": "Mitwirken & Beitragen",
      "arch.contrib.body": "Einstieg über die <a href=\"https://github.com/janpauldahlke/the-ivory-tower#studio-laws\" target=\"_blank\" rel=\"noopener noreferrer\">Studio Laws &amp; Quickstart</a> in der <code>README.md</code>, die 10 Pakete unter <code>packages/</code> ansehen und vor einem Pull Request oder Issue mit <code>pnpm run ci</code> alle Tests und Konformitätsprüfungen lokal prüfen.",
      "arch.r1.k": "Shell & Desktop",
      "arch.r1.v": "Eigenständige Electron-Desktop-App + Paper-&-Ink-Arbeitsplatz nach Kursen organisiert (<code>~/IvoryTower/Courses/</code>).",
      "arch.r2.k": "Steuerung & Gedächtnis",
      "arch.r2.v": "<code>Planen · Schreiben · Prüfen</code>-Schalter (<code>dsh-regisseur</code>) + sprachwahrende Sitzungs-Kompaktierung (DE/EN).",
      "arch.r3.k": "Setzerei & Bildtafeln",
      "arch.r3.v": "Lokaler Typst-A4-Satz (<code>origin: 'human'</code>-Vorschlagsschutz), <code>.PDF</code>- &amp; <code>.DOCX</code>-Export sowie deterministische SVG-Bildtafeln.",
      "arch.r4.k": "Wissen & Fundus",
      "arch.r4.v": "SSRF-geschützte Web Missions + lokales SQLite-FTS5- &amp; SHA-256-Archiv (<code>dsh-fundus</code>) mit <code>passageId</code>-Zitatabgleich.",
      "arch.r5.k": "Redaktionsarchiv",
      "arch.r5.v": "Tokenfreies, SHA-256-verkettetes Aktivitätsjournal (<code>dsh-morgue</code> / <code>ledger.jsonl</code>) + <code>eu-ai-draft</code> → <code>eu-ai-reviewed</code>-Freigabe.",

      "footer.tagline": "Gemeinsam schreiben, ohne die Autorschaft aus der Hand zu geben.",
      "footer.support": "Unterstützen (Ko-fi)",
      "footer.releases": "Releases",
      "footer.license": "AGPL-3.0-Lizenz",
      "footer.legal": "Impressum & Datenschutz",
      "footer.privacy": "Keine Cookies · Kein Tracking · Keine Drittanbieter-Anfragen",
      "footer.builtOn": "Von <a href=\"https://github.com/janpauldahlke\" target=\"_blank\" rel=\"noopener noreferrer\">Jan Paul Dahlke</a> · <a href=\"https://github.com/janpauldahlke/the-ivory-tower/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener noreferrer\">AGPL-3.0</a> · <a href=\"llms.txt\">llms.txt</a>"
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
        desc: "The studio looks up the official text of the German Basic Law (Art. 1 & Art. 20 GG), saves both sources to your local library, pulls the quotes word-for-word without silent rewriting, and prepares a complete 3-page lesson packet.",
        highlights: [
          "Guided web research checks that every source and figure actually appears on the page",
          "Primary quotes are inserted verbatim from the saved original — no silent paraphrasing",
          "Ready-to-print 3-page packet: source sheet, student worksheet &amp; teacher guide"
        ]
      },
      de: {
        title: "Geprüfte Recherche & wortgetreue Zitate",
        meta: "DE · Politik · Klasse 10 · 1:33",
        desc: "Das Studio ruft die amtliche Textfassung von Art. 1 und Art. 20 GG ab, speichert beide Quellen lokal in der Bibliothek, übernimmt die Zitate wortgetreu ohne stilles Umformulieren und erstellt ein komplettes 3-Seiten-Materialpaket.",
        highlights: [
          "Gezielte Web-Recherche prüft, dass jede Quelle und Zahl wirklich auf der Seite steht",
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
        title: "Edit on Paper · Formulas, Diagrams & Word",
        meta: "DE · Physics · Class 10 · 2:08",
        desc: "A Class 10 physics heat-pump worksheet with clean math formulas and a crisp cycle diagram. Click directly on the page to edit in your own hand, accept an AI suggestion with one click, and export both print-ready PDF and editable Word.",
        highlights: [
          "Clean math formulas and a sharp, print-ready heat-pump cycle diagram",
          "Click directly on the sheet to edit your own sentences — never overwritten by the AI",
          "One-click proposal review, personal sign-off footer &amp; editable Word export"
        ]
      },
      de: {
        title: "Direkt auf dem Blatt · Formeln, Schaubild & Word",
        meta: "DE · Physik · Klasse 10 · 2:08",
        desc: "Ein Physik-Arbeitsblatt (Klasse 10) zur Wärmepumpe mit sauber gesetzten Formeln und klarem Kreislauf-Schaubild. Direkt auf dem A4-Bogen selbst editieren, KI-Vorschlag per Klick übernehmen und als PDF sowie Word-Datei exportieren.",
        highlights: [
          "Sauber gesetzte Mathe-Formeln und ein gestochen scharfes Kreislauf-Schaubild",
          "Direkt auf das Blatt klicken und selbst umschreiben — eigene Sätze bleiben geschützt",
          "1-Klick-Übernahme von Vorschlägen, bewusste Freigabe &amp; editierbare Word-Datei"
        ]
      }
    },
    "v2-03": {
      src: "assets/videos/v2-03-en-philosophy-peer-review.mp4",
      poster: "assets/posters/v2-03.jpg",
      tag: "Review Mode · 📌 Notes",
      en: {
        title: "Strict Peer Review & Margin Notes",
        meta: "EN · Philosophy · Class 12/13 · 2:01",
        desc: "Building a Class 12/13 Political Philosophy seminar packet comparing Rawls and Nozick — then switching to locked <strong>Review</strong> mode so the AI critiques argument sharpness and pacing via non-printing 📌 margin notes without altering a single word.",
        highlights: [
          "Two-page seminar packet with comparison table, concept diagram &amp; grading rubric",
          "Locked <strong>Review</strong> mode prevents edits — the AI leaves non-printing 📌 margin notes only",
          "Read and resolve feedback right on the page, then export to PDF &amp; Word"
        ]
      },
      de: {
        title: "Striktes Lektorat & Randnotizen",
        meta: "EN · Philosophie · Klasse 12/13 · 2:01",
        desc: "Ein englischsprachiges Seminar-Paket zu Rawls vs. Nozick — anschließend sperrt der Modus <strong>Prüfen (Lektorat)</strong> alle Textänderungen: Die KI heftet ausschließlich nicht druckende 📌-Randnotizen direkt an die betroffenen Abschnitte.",
        highlights: [
          "Zweiseitiges Seminar-Paket mit Vergleichstabelle, Schaubild &amp; Bewertungsraster",
          "Der Modus <strong>Prüfen</strong> sperrt Änderungen — die KI hinterlässt nur 📌-Randnotizen",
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

    // Show an English-UI poster on the hero trailer in EN, German-UI poster in DE
    if (trailerVideo.paused && trailerVideo.currentTime === 0) {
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
    tab.addEventListener("click", () => {
      userPickedDemo = true;
      selectDemo(tab.dataset.demo);
    });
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

  // Initialize language & demo, then fade in cleanly (zero FOUC / language flash)
  applyLanguage(currentLang);
  selectDemo(currentDemo);
  window.requestAnimationFrame(() => {
    document.documentElement.classList.remove("is-loading");
  });
})();
