# Erlenweg Design

- Quelle aller Werte ist `tokens/` (Aufbau im README). `src/tokens.css`, `src/tokens.json` und `paket/` sind erzeugt. Jede Änderung an Tokens braucht eine neue Version (Regel im README). Neue Farbe: zuerst Rohwert in die Palette, dann Bedeutung in dark und light. Bausteine nutzen nur Bedeutungen. Keine festen Farben, Radien oder Schriften in Komponenten.
- Ablauf: Vorschau im Chat (`preview.html` als Artifact), nach Marks OK auf `main`. Cloudflare veröffentlicht von allein. Keine eigene Teststufe.
- Arbeit läuft über Linear (Team Erlenweg, Projekt Design System).
- Nur erfundene Beispieldaten, keine Secrets.
