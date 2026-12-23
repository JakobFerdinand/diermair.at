# PROTOTYPE: Startseiten-Redesign (nicht mergen)

**Frage:** Wie soll die Startseite aussehen?

Sieben Varianten auf der bestehenden Route `/`, umschaltbar über `?variant=` oder die
pinke Leiste unten (auch mit den Pfeiltasten). Start: `pnpm dev`.

| Variante | Idee |
| --- | --- |
| `A` Waldblick | Große Fotos, Leistungen als Bild-Text-Zeilen, Kontakt als dunkler Abschluss |
| `B` Werkbuch | Seitenleiste mit ständig sichtbarem Kontakt, Leistungen als aufklappbare Liste |
| `D` Baumhöhe | Von der Krone bis zur Wurzel scrollen, mit Höhenmesser |
| `E` Plakat | Riesige Schrift, Signalorange, Foto erscheint je Leistung |
| `F` Rundgang | Seitwärts durch bildschirmfüllende Stationen |
| `G` Fokus | Reduziert: Text links, mitwechselndes Foto rechts |
| `H` Satz | Viel Weißraum, großer Satz mit Fotos in der Zeile |
| `current` | Das aktuelle Design zum Vergleich |

Auf `diermair.at` wird immer `current` ohne Leiste gezeigt.

## Ergebnis

C (dunkel, "Worum geht's?") wurde verworfen und entfernt.

Noch offen. Nach der Entscheidung wird die gewählte Variante sauber neu in
`src/components` umgesetzt; dieser Branch bleibt als Referenz und wird nicht gemergt.
