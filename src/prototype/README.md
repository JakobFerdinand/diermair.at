# PROTOTYPE: Startseiten-Redesign (nicht mergen)

**Frage:** Wie soll die Startseite aussehen?

Drei Varianten auf der bestehenden Route `/`, umschaltbar über `?variant=` oder die
pinke Leiste unten (auch mit den Pfeiltasten). Start: `pnpm dev`.

| Variante | Idee |
| --- | --- |
| `A` Waldblick | Große Fotos, Leistungen als Bild-Text-Zeilen, Kontakt als dunkler Abschluss |
| `B` Werkbuch | Seitenleiste mit ständig sichtbarem Kontakt, Leistungen als aufklappbare Liste |
| `C` Anliegen | Dunkel, Einstieg über "Worum geht's?" mit vorausgefüllter Anfrage-Mail |
| `current` | Das aktuelle Design zum Vergleich |

Auf `diermair.at` wird immer `current` ohne Leiste gezeigt.

## Ergebnis

Noch offen. Nach der Entscheidung wird die gewählte Variante sauber neu in
`src/components` umgesetzt; dieser Branch bleibt als Referenz und wird nicht gemergt.
