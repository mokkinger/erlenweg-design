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
