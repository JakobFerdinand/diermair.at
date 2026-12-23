# PROTOTYPE: Startseiten-Redesign (nicht mergen)

**Frage:** Wie soll die Startseite aussehen?

Neun Varianten auf der bestehenden Route `/`, umschaltbar über `?variant=` oder die
pinke Leiste unten (auch mit den Pfeiltasten). Start: `pnpm dev`.

| Variante | Idee |
| --- | --- |
| `A` Waldblick | Große Fotos, Leistungen als Bild-Text-Zeilen, Kontakt als dunkler Abschluss |
| `B` Werkbuch | Seitenleiste mit ständig sichtbarem Kontakt, Leistungen als aufklappbare Liste |
| `D1` Messlatte | Höhenschieber als Maßband, weiß und reduziert |
| `D2` Abstieg | Höhenschieber, bildschirmfüllende Fotos blenden über |
| `D3` Baumriss | Höhenschieber an einer Baumzeichnung |
| `E` Plakat | Riesige Schrift, Signalorange, Foto erscheint je Leistung |
| `F` Rundgang | Seitwärts durch bildschirmfüllende Stationen |
| `G` Fokus | Reduziert: Text links, mitwechselndes Foto rechts |
| `H` Satz | Viel Weißraum, großer Satz mit Fotos in der Zeile |
| `current` | Das aktuelle Design zum Vergleich |

Auf `diermair.at` wird immer `current` ohne Leiste gezeigt.

## Ergebnis

C (dunkel, "Worum geht's?") wurde verworfen. Von D gefiel die Höhen-Idee, nicht das
Design: ersetzt durch D1 bis D3.

Noch offen. Nach der Entscheidung wird die gewählte Variante sauber neu in
`src/components` umgesetzt; dieser Branch bleibt als Referenz und wird nicht gemergt.
