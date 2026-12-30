# Erlenweg Design

Quelle aller Werte ist der Ordner `tokens/` im W3C-Format (DTCG 2025.10).

| Datei | Inhalt |
| --- | --- |
| `palette.tokens.json` | Rohwerte ohne Bedeutung, z. B. `blue.275` |
| `dark.tokens.json`, `light.tokens.json` | Bedeutungen je Modus, z. B. `accent`. Verweisen immer auf die Palette |
| `base.tokens.json` | In beiden Modi gleich: Schrift, Radien, Abstände, Grössen, Bewegung |
| `erlenweg.resolver.json` | Sagt Werkzeugen, wie die Dateien zusammengehören |

Der Weg eines Werts: `blue.275` (`#7DA8FF`) → `accent` im dunklen Modus → `var(--accent)` im CSS → Baustein.

Bauen mit `python3 src/build.py`, Ergebnis in `dist/`. Testen mit `python3 -m unittest discover tests`.

`src/tokens.css` und `src/tokens.json` werden erzeugt und nicht von Hand geändert. `src/tokens.json` ist die alte, flache Form für Werkstatt und Cockpit.

## Als Paket in einer App

```bash
pnpm add github:mokkinger/erlenweg-design#v1.0.0
```

```css
@import "tailwindcss";
@import "@erlenweg/design/tokens.css";
@import "@erlenweg/design/tailwind.css";
```

| Import | Inhalt |
| --- | --- |
| `@erlenweg/design/tokens.css` | CSS-Variablen, dunkel und hell. Reicht für Apps ohne Tailwind |
| `@erlenweg/design/tailwind.css` | Klassen wie `bg-surface`, `text-muted`, `rounded-card`, `p-s4`, `text-title` |
| `@erlenweg/design` | `tokens` und `cssVar("accent")` für TypeScript, z. B. in Diagrammen |

Für Dauer und Bauhöhe gibt es in Tailwind keine eigene Gruppe: `duration-(--dur-fast)`, `h-(--h-m)`.

Der Modus folgt dem Gerät. Fest einstellen mit `data-theme="dark"` oder `data-theme="light"` am `html`-Element.

## Neue Version

Version in `package.json` erhöhen, Eintrag in `CHANGELOG.md`, Pull Request. Nach dem Merge setzt GitHub den Tag von selbst.

| Stelle | Wann | Beispiel |
| --- | --- | --- |
| gross (2.0.0) | Eine App kann kaputtgehen: Token umbenannt oder entfernt | `accent` heisst neu `brand` |
| mittel (1.1.0) | Etwas kommt dazu | neue Farbe `data-heater` |
| klein (1.0.1) | Ein Wert ändert sich, der Name bleibt | `accent` wird etwas dunkler |
