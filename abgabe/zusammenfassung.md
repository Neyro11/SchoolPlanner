# Smart School Planner – Meilenstein 1

**M431 · A08 · Gruppe 2: Jan, Fabrice und Robin**
*Schütze dich vor vergessenen Hausaufgaben.*

## Was wir bisher umgesetzt haben
- **Aufgaben erfassen (Muss):** Titel, Fach (feste Liste mit 8 Fächern), Abgabetermin und eine optionale Beschreibung. Fehlt eine Pflichtangabe, erscheint eine Fehlermeldung.
- **Übersicht sortiert nach Abgabetermin (Muss):** Die früheste Aufgabe steht zuoberst. Jede Aufgabe zeigt einen farbigen Fach-Badge und das Datum (z. B. „Fr, 04.12.2026“). Ist sie überfällig, heute oder morgen fällig, gibt es einen Hinweis.
- **Offen/erledigt markieren (Muss):** Mit der Checkbox wandert eine Aufgabe in die Liste „Erledigt“ (durchgestrichen). Wird der Haken entfernt, ist sie wieder offen. Oben zählen wir die offenen und erledigten Aufgaben.
- **Datenhaltung (Muss):** Alle Aufgaben werden im **localStorage** des Browsers als JSON gespeichert. Nach dem Neuladen oder Schliessen sind sie noch da.
- **Oberfläche:** eine einzige Seite, nur Darkmode, funktioniert am Computer und am Handy. Logo: ein simpler Schutzengel, dessen Flügel ein „M“ bilden.
- **Technik:** HTML, CSS und JavaScript ohne Framework, aufgeteilt in `css/`, `js/` (storage, tasks, app) und `img/`.

## Herausforderungen und Lösungen
| Problem | Lösung |
|---|---|
| `new Date("2026-12-05")` wird als UTC gelesen, dadurch war das Datum teilweise um einen Tag verschoben. | Wir zerlegen das Datum selbst und erstellen es in lokaler Zeit (`new Date(jahr, monat-1, tag)`). |
| localStorage kann nur Text speichern. | Die Aufgabenliste wird mit `JSON.stringify` gespeichert und mit `JSON.parse` wieder geladen. Kaputte Daten fangen wir ab. |
| Offene und erledigte Aufgaben dürfen nicht verwechselt werden. | Jede Aufgabe hat ein Feld `done` (true/false). Die beiden Listen werden getrennt gefiltert und angezeigt. |
| Bei zwei Aufgaben mit demselben Termin war die Reihenfolge zufällig. | Bei gleichem Datum sortieren wir zusätzlich nach dem Erstellungszeitpunkt. |

## Nächste Schritte
| Wer | Was (nächste Muss-Anforderung) |
|---|---|
| Jan | Stundenplan mit Wochentag, Zeit, Fach und Zimmer erfassen und anzeigen |
| Fabrice | Aufgaben nach Fach filtern |
| Robin | Erinnerung vor einem Abgabetermin in der App anzeigen |
| Alle | Testen mit Beispieldaten, danach (Kann) Wochenübersicht |

*(Die Aufteilung ist ein Vorschlag und kann noch angepasst werden.)*
