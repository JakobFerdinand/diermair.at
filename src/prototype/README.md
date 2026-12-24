# PROTOTYPE: Startseiten-Redesign (nicht mergen)

**Frage:** Wie soll die Startseite aussehen?

Zehn Varianten auf der bestehenden Route `/`, umschaltbar über `?variant=` oder die
pinke Leiste unten (auch mit den Pfeiltasten). Start: `pnpm dev`.

| Variante | Idee |
| --- | --- |
| `A` Waldblick | Große Fotos, Leistungen als Bild-Text-Zeilen, Kontakt als dunkler Abschluss |
| `B` Werkbuch | Seitenleiste mit ständig sichtbarem Kontakt, Leistungen als aufklappbare Liste |
| `D1` Messlatte | Höhenschieber als Maßband, weiß und reduziert |
| `D2` Abstieg | Höhenschieber, bildschirmfüllende Fotos blenden über |
| `D2a` Baum | Idee von D2 mit eigenem Regler |
| `D2b` Maßband | Idee von D2 mit eigenem Regler |
| `D2bl` / `D2bu` | D2b weiß ohne weiße Karten: Schlussteil der Startseite und eine Unterseite |
| `D2bw` / `D2bs` | D2b mit großem Logo ohne Kachel in Weiß bzw. in Schwarz |
| `D2c` Kletterseil | Idee von D2 mit eigenem Regler |
| `D2d` Bildleiste | Idee von D2 mit eigenem Regler |
| `D3` Baumriss | Höhenschieber an einer Baumzeichnung |
| `E` Plakat | Riesige Schrift, Signalorange, Foto erscheint je Leistung |
| `current` | Das aktuelle Design zum Vergleich |

Alle Redesigns haben einen passenden Höhenregler statt der Scrollbar. F, G und H wurden
verworfen.

Auf `diermair.at` wird immer `current` ohne Leiste gezeigt.

## Ergebnis

C (dunkel, "Worum geht's?") wurde verworfen. Von D gefiel die Höhen-Idee, nicht das
Design: ersetzt durch D1 bis D3.

Noch offen. Nach der Entscheidung wird die gewählte Variante sauber neu in
`src/components` umgesetzt; dieser Branch bleibt als Referenz und wird nicht gemergt.
