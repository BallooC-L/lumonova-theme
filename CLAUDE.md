# LUMOnova Shopify-Theme — Claude-Code-Kontext

Kontext für Claude Code. Zuerst lesen, bevor du Änderungen machst.

## Was das ist

Handgebautes **Shopify-Theme (Liquid)** für die Smart-Lighting-Marke **LUMOnova**
(C&L Handels GmbH, Formerweg 12, 47877 Willich). **Kein Dawn/Impulse** — aus einem
React-Konzept nach Liquid portiert. `config/settings_schema.json` enthält nur
`theme_info` und die Gruppe **SEO** (`seo_index_en`, Standard aus: Seiten unter
`/en` tragen `noindex, follow`). Sonst keine globalen Settings; `settings.favicon`
o. Ä. rendert daher nie.

**Nicht verwechseln:** Es gibt ein zweites Repo `lumonova-concept` (React/Vite,
Vercel) — das ist die Präsentations-/Konzeptseite. **Dieses** Repo ist der echte
Shop (Phase 2).

## Deployment — WICHTIG

Das Theme deployt über die **Shopify-GitHub-Integration, gebunden an `main`**
(nicht via CLI-Push). Es ist ein **Zwei-Wege-Sync**:
- Push auf `main` → synchronisiert automatisch ins verbundene Shopify-Theme.
- Änderungen im Shopify-Theme-Editor → werden als `shopify[bot]`-Commits
  ("Update from Shopify for theme …") nach `main` zurück-committet.

**Folge: Ein Push auf `main` kann direkt live gehen.** Deshalb:
- Alles Unfertige auf einem **Feature-Branch** entwickeln, nicht direkt auf `main`.
- Vor Arbeit auf `main` immer `git fetch` — der Editor-Sync oder der Kollege
  können `main` bewegt haben (Merge dann als Fast-Forward/Rebase, **nie** force-push).
- Ob das verbundene Theme live oder unpubliziert ist, steht nur im Shopify-Admin
  (Online Store → Themes). Claude hat **keinen** Zugriff auf den Shopify-Admin.

## Workflow-Regeln (von Leon)

- **Nie** direkt auf `main` pushen ohne Freigabe; **nie** aufs Live-Theme pushen.
- Änderungen vorher mit **Leon + Daniel** (Kollege, Repo-Owner `BallooC-L`,
  `balloo@ozeanos-cl.de`) abstimmen. Daniel pusht oft per GitHub-Web-Upload
  (Commits "Add files via upload").
- Sauber in **thematisch getrennten Commits** arbeiten (Bugs / Compliance /
  Texte / Layout), damit Einzelnes gezielt zurückgenommen werden kann.
- **Koordination:** Vor jedem Paket die neuen Kommentare in Issue #1
  (`gh api repos/BallooC-L/lumonova-theme/issues/1/comments`) lesen. Übergaben und
  Fragen dort nach Vorlage. Das Repo ist öffentlich: dort nur Technik.

## Brand-Regeln (nicht verhandelbar)

- **SMART+ trägt überall "Kommt 2027."** (EN "Coming 2027."; Entscheidung Leon
  30.11.2026). Im Theme kommt das aus dem Schlüssel `general.smart_plus_launch`,
  nicht aus dem allgemeinen "Demnächst" (`general.coming_soon`, gilt für alle
  anderen Stufen und Kategorien).
- **Matter nur bei SMART+.** Erlaubt ist Matter ausschließlich an zwei Stellen,
  je mit "Kommt 2027."-Kennzeichnung: Mega-Menü SMART+-Zeile und
  SMART+-Tier-Karte. Sonst **kein** Matter, **kein** Apple Home, **kein** SmartThings.
- **Kompatibilität pro Tier:**
  - CLASSIC / CLASSIC+ / Panels / Tri-Proof: kein Smart, kein Wi-Fi.
  - SMART (Bulbs): Tuya / Wi-Fi 2,4 GHz, Amazon Alexa & Google Home. **Kein**
    Apple Home, **kein** Matter, **kein** SmartThings.
  - SMART+: Matter, Apple Home, SmartThings, aber "Kommt 2027.".
- **Keine Gedankenstriche** (– oder —) als Stilmittel in Marketing-Texten
  (Punkt/Komma stattdessen). Bereichsangaben bleiben: `Mo–Fr`, `2700K–6500K`,
  `€20–€60`, `A–Z`, Uhrzeiten.
- **Tier-Namen exakt:** CLASSIC / CLASSIC+ / SMART / SMART+. Keine Alternativen
  wie Basic/Pro.
- **Fünf Produktfamilien:** Smart Bulbs, Filament, Panels, Ceiling Lights,
  **Tri-Proof** (IP65-Feuchtraumleuchten, CLASSIC, ohne Smart-/Matter-Claims —
  dort nichts "smart" ergänzen).
- **Amber `#E8A060`** ist die einzige Akzentfarbe, auch für Häkchen in Listen.
  Grün `#4CAF8A` nur in der Logo-Tagline.
- **Schrift auf Amber-Flächen ist `#141210`**, nie Weiß (Weiß auf Amber hat nur
  rund 2,2 zu 1). Gilt für Buttons, Hover-Zustände und Badges (Leon 30.11.2026).
- **Lichtbogen aus dem Logo:** nur im Footer-Hintergrund (Entscheidung Leon
  22.11.2026). Die frühere Regel "kein Lichtbogen" gilt weiter für alle anderen Stellen.
- **Standort Willich (NRW)** — nicht Hamburg, nicht Berlin.
- **Garantie: 3 Jahre auf alle Produkte, Panels eingeschlossen** (Entscheidung
  Leon 09.10.2026). In Leisten, Kaufbox, Listen **"3 Jahre Garantie"** (ohne "EU"),
  im Fließtext und rechtlich **"3 Jahre LUMOnova-Garantie"** (freiwillige
  Herstellergarantie; die gesetzliche Gewährleistung sind 2 Jahre). Nie
  "EU-Garantie", nie "gesetzliche Garantie" für die drei Jahre, keine Zusätze wie
  "keine Ausnahmen". Daniels Pflichthinweis "EU-Gewährleistungsrecht" (GARAN,
  Produktseite) ist etwas anderes und bleibt.
- **Schreibweisen:** "Wi-Fi 2,4 GHz" mit Komma. Nie "dimmbar", und auch nie
  "gedimmt" in Szenen- und Alt-Texten; wenn Helligkeit, dann "Helligkeit per App
  einstellbar".
- **App-Name:** Tuya, nie Smart Life.
- **E-Mail-Domain immer `lumo-nova.de`**, nie `lumonova.com`. (support@ und info@
  sind beide im Einsatz; welche offiziell wird, klärt Leon mit Daniel.)

## Struktur & wo Inhalte liegen

Standard-Shopify-Layout: `assets/`, `config/`, `layout/`, `locales/`, `sections/`,
`snippets/`, `templates/`.

- **Alle sichtbaren Texte** liegen in `locales/de.default.json` (Default) und
  `locales/en.json`, gepflegt über Shopify **Translate & Adapt**. Beide Dateien
  beginnen mit einem `/* … */`-Kommentarblock → **kein striktes JSON**; vor dem
  Validieren mit strengen Parsern den Header bis zur ersten `{` abschneiden.
  DE- und EN-Keys **symmetrisch** halten (sonst `MatchingTranslations`-Fehler).
- **Startseite (Facelift C):** `templates/index.json` mit den Sektionen
  `home-hero` (Szenen-Blöcke), `home-range` (Reiter-Blöcke, Karten aus
  `snippets/product-card-c.liquid`), `home-rooms`, `home-tiers` (Stufenleiter +
  SMART+-Warteliste, Kundenformular-Tag `smart-plus-waitlist`) und `home-compat`.
  `main-index.liquid` ist nicht mehr eingebunden (Altbestand). Leere Texte in
  Sektionen/Blöcken fallen auf Sprachschlüssel zurück (`home_c.*`, `nav_c.*`,
  `announcement.*`), so funktionieren DE und EN ohne Translate & Adapt.
- **Header** (`sections/header.liquid`): Mega-Menü mit Kategorie- und Link-Blöcken
  (in `config/settings_data.json`), Status der Produktlinien aus
  Theme-Einstellungen > Produktlinien über `snippets/tier-status.liquid`
  (dieselbe Quelle wie die Stufenleiter). Gemeinsame Werte und Bausteine
  (Farben, Abstände, Buttons, Karten) in `assets/facelift.css`.
- Section- und Block-Namen im Schema: **max. 25 Zeichen** (deshalb "Start: …").
- **Produktseite (Facelift C):** Kaufbereich für alle Produkte in
  `snippets/product-buy-c.liquid` (Galerie, Kaufbox, Statuszeile mit Lieferzeit aus
  Theme-Einstellungen > Produktseite, Daniels Energielabel und GARAN-Hinweis).
  Optionale Metafelder: `custom.key_facts` (Liste "Titel | Unterzeile", sonst
  `custom.usps`), `custom.related_products` ("Passt dazu", sonst erste
  Kategorie-Kollektion), `custom.pack_size` (Zahl, Badge ab 2), `custom.card_specs`
  (Datenzeile der Karte). **Shop-Status:** Das Theme liest nur `variant.available`
  (Shop aus = Bestand 0 ohne Weiterverkauf). Nicht kaufbar: grauer Punkt und
  deaktivierter Button, beide "Derzeit nicht verfügbar"; Preis 0 bleibt Anfrage per Mail.
  Block-Vorlage `product.blocks` (A60): RGB-Slider nur noch seitenbreit (mobil Bild
  oben, Bedienung darunter), Szenen-Umschalter mit Setting "Darstellung", Blocktyp
  "Kachel-Raster" (`snippets/pdp-tile-grid.liquid`).
- **Dynamische Blöcke (Paket 3b, nach Rückmeldung des Dynamik-Chats 30.11.2026):**
  Kelvin-Regler mit zwei Bildebenen (`snippets/fb-cct-layers.liquid`, 2700 K unten,
  6500 K darüber, ohne eigenes 6500-K-Bild der kühle Filter der Vorlage), Anzeige
  ohne Tausenderpunkt. Szenen als Buttons mit `aria-pressed`. Regler: Klasse
  `fb-range` (Feld 44 px, Spur 12 px; nicht `c-range`, die gehört der Startseite).
  Videos nur über `snippets/fb-video-loop.liquid` + `assets/fb-video-loop.js`
  (Hero, Banner, Bild + Text, Video-Loop): `preload="none"`, Start nahe am
  Sichtfeld, Standbild darunter, bei reduzierter Bewegung kein Video. Logik-Änderungen
  an initRGB/initCCT/initScene mit dem Dynamik-Chat abstimmen.
- **Bilder** werden als `shopify://shop_images/<dateiname>` referenziert. Die
  Dateien selbst liegen in **Shopify Files (Admin)**, nicht im Repo. Dateinamen
  **nicht raten** — beim Nutzer erfragen oder er weist im Editor zu.
- **Icons** sind Inline-SVG aus `snippets/icon.liquid` (Material Symbols Outlined,
  24 px), aufgerufen in der alten Hülle
  `<span class="material-symbols-outlined" …>{% render 'icon', name: '…' %}</span>`.
  Keine Icon-Schrift laden, keine Icon-Namen als Text (landen sonst im Suchergebnis).
- **Schriften** liegen als woff2 in `assets/` und kommen über `snippets/fonts.liquid`
  (beide Layouts). **Keine Anfrage an Google Fonts** (DSGVO, Entscheidung Leon
  30.11.2026). Neue Schrift (z. B. Outfit für Paket 2): woff2 ins Theme, `@font-face`
  mit `font-display: swap` in dieses Snippet.
  In JS-Strings (Warenkorb) steht das SVG-Markup direkt.
- **SEO im Layout:** Titel hängt " | LUMOnova" genau einmal an; Meta-Beschreibung
  fällt auf die Produkt-/Kollektions-/Seitenbeschreibung zurück; JSON-LD aus
  `snippets/structured-data-product.liquid` (genau ein Product) und
  `structured-data-site.liquid` (Startseite). Keine App gibt JSON-LD aus (Stand 30.11.2026).

## Validierung

- `shopify theme check` läuft **offline** und ist der Standard-Check. Falls der
  `shopify`-Befehl nicht im PATH ist: `npx shopify theme check`.
- **Block-`name` im Schema max. 25 Zeichen** (Shopify-Server-Regel, `theme check`
  merkt es nicht). Sync-Fehler stehen nur im Admin; echte Fehlermeldung per CLI-Push
  in ein unveröffentlichtes Wegwerf-Theme holen.
- **Bekannte, vorbestehende Lints** (nicht jagen): `ImgWidthAndHeight` an quasi
  jedem `<img>`, `ParserBlockingScript` in `theme.liquid`, `MatchingTranslations`
  für `products.product.on_sale` (fehlt in EN), `MissingAsset` fürs Passwort-Logo.
- Locale-JSON nach jeder Änderung auf Gültigkeit prüfen (Header abschneiden, s. o.).
