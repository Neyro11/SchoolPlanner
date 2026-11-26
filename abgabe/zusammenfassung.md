# Smart School Planner – Meilenstein 1

**M431 · A08 · Gruppe 2: Jan, Fabrice und Robin**
*Schütze dich vor vergessenen Hausaufgaben.*

## Was wir bisher umgesetzt haben
- **Aufgaben erfassen (Muss):** Titel, Fach (feste Liste mit 8 Fächern), Abgabetermin und eine optionale Beschreibung. Fehlende Pflichtfelder werden rot markiert und erklärt (Bootstrap-Formularvalidierung). Nach dem Speichern erscheint eine kurze Bestätigung (Bootstrap-Toast).
- **Übersicht sortiert nach Abgabetermin (Muss):** Die früheste Aufgabe steht zuoberst. Jede Aufgabe zeigt einen farbigen Fach-Badge, das Datum (z. B. „Fr, 04.12.2026“) und Hinweise wie „Überfällig!“, „Heute fällig“ oder „Morgen fällig“.
- **Offen/erledigt markieren (Muss):** Mit der Checkbox wandert eine Aufgabe in die Liste „Erledigt“ (durchgestrichen). Wird der Haken entfernt, ist sie wieder offen. Oben zeigen drei Karten die Zahl der offenen, bald fälligen und erledigten Aufgaben. Vor dem Löschen fragt die App nach (Bootstrap-Modal).
- **Datenhaltung (Muss):** Alle Aufgaben werden im **localStorage** des Browsers als JSON gespeichert. Nach dem Neuladen oder Schliessen sind sie noch da.
- **Oberfläche mit Bootstrap 5:** Navbar, Grid (Formular links, Listen rechts, am Handy untereinander), Cards, List-Group und Badges. Darkmode über `data-bs-theme="dark"`, die Hauptfarbe ist an unser Schutzengel-Logo angepasst.
- **Technik:** HTML, CSS, JavaScript und Bootstrap 5.3, aufgeteilt in `css/`, `js/` (storage, tasks, app), `img/` und `lib/` (Bootstrap).

## Herausforderungen und Lösungen
| Problem | Lösung |
|---|---|
| `new Date("2026-12-05")` wird als UTC gelesen, dadurch war das Datum teilweise um einen Tag verschoben. | Wir zerlegen das Datum selbst und erstellen es in lokaler Zeit (`new Date(jahr, monat-1, tag)`). |
| localStorage kann nur Text speichern. | Die Aufgabenliste wird mit `JSON.stringify` gespeichert und mit `JSON.parse` wieder geladen. Kaputte Daten fangen wir ab. |
| Bootstrap ist standardmässig blau, unser Logo türkis. | Wir überschreiben in `style.css` die Bootstrap-CSS-Variablen (`--bs-primary`, `--bs-btn-bg` …). |
| Bootstrap über das Internet (CDN) funktioniert nur mit WLAN. | Bootstrap liegt lokal im Ordner `lib/`, so läuft die Demo auch offline. |
| Offene und erledigte Aufgaben dürfen nicht verwechselt werden. | Jede Aufgabe hat ein Feld `done` (true/false). Die beiden Listen werden getrennt gefiltert und angezeigt. |

## Nächste Schritte
| Wer | Was (nächste Muss-Anforderung) |
|---|---|
| Jan | Stundenplan mit Wochentag, Zeit, Fach und Zimmer erfassen und anzeigen |
| Fabrice | Aufgaben nach Fach filtern |
| Robin | Erinnerung vor einem Abgabetermin in der App anzeigen |
| Alle | Testen mit Beispieldaten, danach (Kann) Wochenübersicht |

*(Die Aufteilung ist ein Vorschlag und kann noch angepasst werden.)*
