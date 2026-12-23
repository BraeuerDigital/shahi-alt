# SHAHI Küche – Website

Statische Multi-Page-Website für **SHAHI Küche**, Bachgasse 17, 88400 Biberach an der Riß.
Lieferservice · Abholung. Künftige Domain: `www.shahi-biberach.de` (noch **nicht** verknüpft).

Die Gestaltung und Bestellauswahl folgen dem [MINAR-Stand fa7b205](https://github.com/BraeuerDigital/minar/tree/fa7b205edc5df41e64df9d217ed60dd4370cb83f). Karte, Betriebsdaten und Preise stammen von SHAHI. Das Favicon nutzt das S aus der eigenen Wortmarke. Die Galerie zeigt Servierbeispiele aus dem Schwesterbetrieb.

## Vorschau zur Abnahme

[Testmodus](https://braeuerdigital.github.io/shahi-alt/public/index.html) · [Lieferorte](https://braeuerdigital.github.io/shahi-alt/public/lieferservice.html)

`operation.presentation: true` aktiviert die Vorführung ohne Versand unabhängig von Uhrzeit und URL. Der Eröffnungshinweis erscheint beim Startseitenaufruf bis einschließlich 15.01.2027 ohne Speicherung. Auf anderen Seiten mit Eröffnungsdialog ist er mit `?eroeffnung=1` abrufbar. Die Vorführung hat einen eigenen Sitzungswarenkorb und Beispieldaten. Der Bestellbon lässt sich prüfen und drucken. Versand, Kopierfunktion, Telefon- und WhatsApp-Direktlinks sind gesperrt.

Die [Ortsauswahl](docs/LIEFERORTE.md) beruht auf einer Näherung anhand von Ortsmitten. Vor Betriebsstart Adresse, Grenzen und Tarife prüfen und die freigegebenen Orte einzeln bestätigen. `presentation: false` stellt den regulären Vor-Eröffnungsmodus wieder her. Nach jeder Umstellung neu bauen. Erst nach fachlicher Freigabe den normalen Bestellbetrieb aktivieren. Vorher insbesondere Datenschutz, Impressum und tatsächliches Hosting abgleichen.

- Nr. 90–94 bieten sieben Soßen, bis zu zwei inklusive. Ab der dritten Soße gilt der Shahi-Dippreis. Becher sind getrennt. Bei Nr. 95–96a gibt es keine bezahlten Soßen im Gericht.
- Nr. 70–72 haben zwei oder vier Soßen inklusive. Nr. 71 bietet ebenso viele frei kombinierbare Burger. Bei Nr. 73 bitte Beilagen, das enthaltene Getränk, Sorten, Größe und Pfand bestätigen.
- Nr. 136 lässt null bis vier Beläge zu. Preise der Party-Pizzen bleiben 28 und 34 Euro.
- Extra Weichkäse bei den überbackenen Gerichten kostet nur in der Vorführung 1,00 €. Vor Freigabe den Preis und die Kennzeichnung bestätigen, dann `previewOnly` und den zugehörigen Prüfpunkt bearbeiten.
- Die Inklusivmengen und Auswahlmöglichkeiten mit dem Betrieb abstimmen. [Offene Punkte](docs/PRUEFPUNKTE-SPEISEKARTE.md) vor Freigabe abarbeiten.

Nach Änderungen `node tools/build.mjs` und `node tests/upsells.mjs` ausführen. Der Test vergleicht Preise, Pfand, Liefertarife und Zeiten mit dem Ausgangsstand sowie die Ortsauswahl mit dem Präsentationsstand.

HTML, CSS und Vanilla JavaScript – keine Frameworks, keine Datenbank, kein Backend, keine externen Dienste oder Schriften.
Hosting: **GitHub Pages** (wie bisher bei SHAHI), Veröffentlichung nur manuell – siehe [`docs/HOSTING-UND-DOMAIN.md`](docs/HOSTING-UND-DOMAIN.md).

> **Status: Vor-Eröffnungsmodus.** Die Speisekarte ist sichtbar, Bestellanfragen sind gesperrt. Vor dem Livegang fehlen Betreiberangaben, Zahlungsarten, Steuerstatus, bestätigte Liefergebiete und die rechtliche Freigabe – siehe [`docs/FREIGABELISTE.md`](docs/FREIGABELISTE.md). Alle Seiten sind `noindex`.

## Seiten

| URL | Inhalt |
|-----|--------|
| `index.html` | Startseite (Hero mit animiertem Logo, Vorstellung, Galerie, Lieferservice, Öffnungszeiten, CTA) |
| `speisekarte/index.html` | komplette Speisekarte mit Kategorie-Sprungleiste, Scrollspy und Suche (`?q=` möglich) |
| `speisekarte/<kategorie>.html` | 16 Kategorieseiten, z. B. `pizza.html`, `burger.html`, `doener.html` |
| `bestellen.html` | Warenkorb „Ihre Bestellung“, Angaben, Bestellübersicht im Bon-Stil, WhatsApp |
| `lieferservice.html` | Entfernungszonen, Mindestbestellwerte, Lieferkosten, Zeiten |
| `ueber-uns.html`, `kontakt.html` | Vorstellung; Adresse, Telefon, WhatsApp, Öffnungszeiten, Google-Maps-Link |
| `bestellinformationen.html` | Bestell- und Verbraucherinformationen inkl. Liefer- und Zahlungsbedingungen (Entwurf) |
| `widerruf.html` | Widerruf und Verbraucherrechte (Entwurf) |
| `allergene.html` | Allergene und Zusatzstoffe aller Gerichte (auch ohne JavaScript lesbar) |
| `impressum.html`, `datenschutz.html` | Entwürfe mit markierten Platzhaltern |
| `404.html` | Fehlerseite (am Domain-Stamm) |

## Struktur

```text
├── public/                       ← wird veröffentlicht
│   ├── *.html, speisekarte/*.html  erzeugte Seiten (nicht von Hand bearbeiten)
│   └── assets/
│       ├── css/styles.css        MINAR-Designsystem 1:1 + Block „SHAHI – notwendige Anpassungen“
│       ├── js/menu-data.js       ALLE Inhalte: Betrieb, Restaurant, Zeiten, Lieferzonen, Zahlung, Steuer, Gerichte
│       ├── js/app.js             Navigation, Öffnungsstatus, Speisekarte, Suche, Warenkorb, Bon, WhatsApp
│       ├── js/fx.js              Interaktions-Effekte (unverändert von MINAR)
│       ├── js/logo-anim.js       Logo-Intro der Startseite
│       ├── logo/                 Logo-Varianten (wie MINAR), Favicons
│       └── images/illu/          eigene Illustrationen neben den Beispielfotos
├── tools/
│   ├── build.mjs                 Seitengenerator + Datenprüfung + Prüfpunkte-Liste
│   ├── logo/schriftzug.py        Schriftzug „SHAHI“ aus den MINAR-Formen → logo/paths.json
│   ├── logo/compose.py           Logo-Varianten Kopf, Fuß, Bon, Favicon (1:1 MINAR)
│   ├── logo/logo_anim.py         Logo-Intro (1:1 MINAR)
│   └── migration/                einmalige Übernahme der bisherigen SHAHI-Daten
├── tests/
│   ├── e2e.py                    Browser-Tests (86 Prüfungen)
│   └── vergleich.py              Screenshots MINAR ↔ SHAHI → docs/abnahme/
├── docs/                         Abschlussbericht, Freigaben, Pflege, Hosting, Migration, Tests
├── index.html, .nojekyll         Weiterleitung nach public/ (nur Vorschau „Deploy from a branch“)
└── MASTERPROMPT.md               Auftrag
```

## Inhalte pflegen

**Preise und Gerichte:** nur `public/assets/js/menu-data.js` bearbeiten – die Seiten lesen die Daten beim Aufruf. Danach zur Kontrolle `node tools/build.mjs` (prüft die Daten, erzeugt die Allergenübersicht neu).

**Öffnungszeiten, Lieferzonen, Zahlung, Betreiber, Eröffnung, Seitentexte oder neue Kategorie:** `menu-data.js` bzw. `tools/build.mjs` anpassen und neu erzeugen:

```bash
node tools/build.mjs
```

(Node.js ≥ 16, keine Pakete nötig.) Anleitung für den Betrieb: [`docs/BETRIEB-UND-PFLEGE.md`](docs/BETRIEB-UND-PFLEGE.md).

Aufbau eines Gerichts (wie MINAR, erweitert um ID, Füllmenge, Steuerart und Prüfpunkte):

```js
{ id: "burger-hamburgerle", nr: "20", cat: "burger", name: "Hamburgerle",
  desc: "100 g Rindfleisch-Patty und Smoky Cocktailsoße",
  prices: [5.5],                       // oder [["klein", 4.9], ["groß", 6.9]], Getränke [["0,5 l", 2.5, 500]]
  codes: "A,C,G,F,J,6,7,8",            // Buchstaben = Allergene, Zahlen = Zusatzstoffe
  opts: ["burger-beilage", "burger-extras"] }
// Getränke: pfand: 0.25 (null = unbekannt → online nicht bestellbar)
// checks: [{ field, note, blocks: true }] = offener Prüfpunkt; blocks sperrt im Normalbetrieb die Online-Bestellung
```

## Eröffnung

`operation.mode` in `menu-data.js`:

- `"vor-eroeffnung"` – Speisekarte sichtbar, Warenkorb zum Ausprobieren, **keine** Bestellübersicht/WhatsApp.
- `"geoeffnet"` – Normalbetrieb. Die Online-Bestellung schaltet sich aber erst frei, wenn Betreibername, Rechtsform, E-Mail, Zahlungsarten und Umsatzsteuer-Status eingetragen sind (Livegang-Schutz).

Bestellpause, Sonderöffnungszeiten, Betriebsferien und kurzfristige Schließungen stehen unter `hours`.

## Bestellablauf (WhatsApp)

1. Gerichte in der Speisekarte wählen und konfigurieren (Größe, Beilage, Extras, Beläge, Hinweis).
2. Warenkorb „Ihre Bestellung“ (Seite oder Drawer): Menge (− / +, bei 1 entfernt „−“ die Position), „Ändern“, „Entfernen“.
3. Abholung oder Lieferung (nur bestätigte Orte), Angaben, Wunschzeit („so schnell wie möglich“ oder heute im 15-Min.-Raster, Vorlauf 20 Min. Abholung / 30 Min. Lieferung).
4. „Weiter zur Übersicht“ (ggf. vorher Getränke-Abfrage) → Bestellübersicht im Bon-Stil.
5. „Weiter zu WhatsApp“ öffnet WhatsApp mit der Nachricht an 0179 69 500 47; der Kunde sendet selbst. Keine Erfolgsmeldung – SHAHI bestätigt individuell. Ausweg: „Bestelltext kopieren“.

Berechnung zentral in `app.js` (`lineCalc`, `totals`, `taxBreakdown`) in **ganzen Cent**: Warenwert, Getränkepfand, Lieferkosten je Zone; Mindestbestellwert zählt nur den Warenwert. Steuer: Speisen 7 %, Getränke 19 %, Pfand wie Getränk, Lieferkosten anteilig – wird nur ausgewiesen, wenn der Steuerstatus bestätigt und `tax.show` gesetzt ist; aufgeschlagen wird nie etwas.

Bestellreferenz `SHA-A-YYYYMM-XXXXXXXX` (Abholung) bzw. `SHA-L-…` (Lieferung): 8 Zeichen aus `23456789ABCDEFGHJKLMNPQRSTUVWXYZ` via `crypto.getRandomValues()`, stabil für den Bestellentwurf. Datensparsamkeit: localStorage `shahi-cart-v1` nur Gerichtsauswahl (12 h), sessionStorage `shahi-form-v1` Kontaktangaben (endet mit dem Tab).

## Designgrundlage

Unverändert das MINAR-Designsystem „Future Edition“ (Orange/Grün): Farbvariablen (`--shahi-*`, Werte identisch zu `--minar-*`), Blattform-Ecken, Buttons mit Licht-Spot/Lichtstreif/Roll-Label/Magnet, sich kreuzende Laufbänder, Outline-Schriftzug im Hintergrund („SHAHI“), Kategorie-Karten mit Tilt, Gerichte mit Spotlight, gleitender Navigations-Indikator, Scroll-Fortschritt, Scrollspy. Effekte werden bei „Bewegung reduzieren“ und auf Touch-Geräten reduziert.

Logo: überall das Logo des SHAHI-Flyers (Tier vor der Sonne, Zierlinien, Halbmond mit Stern, „SHAHI Küche“) – identisch mit dem MINAR-Logo bis auf den Schriftzug; Varianten und Größen wie bei MINAR (`tools/logo/compose.py`).

## Logo-Intro (Startseite)

**1:1 die MINAR-Animation** (`logo-anim.js` unverändert bis auf den Selektor): Logo-Aufbau (Sonne → Linien → Halbmond → SHAHI → Küche → Unterzeile) · ruhiger Stand · Aufbäumen mit dreimaligem Strampeln der Vorderläufe · Sprung in die Original-Pose · danach völlig still. Gesamt ca. 5,5 s, keine Schleife. Ohne JavaScript oder bei „Bewegung reduzieren“ sofort statisch.

- Formen: MINAR-Logovorlage (`tools/logo/paths-minar.json`). Schriftzug „SHAHI“: „A“ und „I“ original, „H“ aus zwei Original-„I“, „S“ aus Bookman Demi auf die Strichstärke des Originals gebracht (`tools/logo/schriftzug.py`). Unterzeile „— LIEFERSERVICE • ABHOLUNG —“ aus der Original-Unterzeile (ohne „Restaurant“, laut Flyer Abholung und Lieferservice).
- Dateien: `public/assets/logo/shahi-logo-anim.svg` (inline eingesetzt), `public/assets/js/logo-anim.js`.
- Neu erzeugen: `python3 tools/logo/schriftzug.py && python3 tools/logo/compose.py && python3 tools/logo/logo_anim.py && node tools/build.mjs`.

## Lokal ansehen und testen

```bash
cd public && python3 -m http.server 8000      # → http://localhost:8000
node tools/build.mjs                           # Seiten erzeugen, Daten prüfen
pip install playwright pillow && playwright install chromium
python3 tests/e2e.py                           # 86 Browser-Prüfungen
python3 tests/vergleich.py /pfad/zu/minar/public   # Screenshots MINAR ↔ SHAHI
```

## Sicherung des vorherigen Stands

Der bisherige SHAHI-Stand (eigenes Design, `BraeuerDigital/shahi@439c4df`) liegt unverändert im Branch **`sicherung/shahi-vor-minar-2026-11-16`**. Das MINAR-Repository wurde nicht verändert.
