# Smart School Planner 😇

*Schütze dich vor vergessenen Hausaufgaben.*

Schulprojekt M431 (Gruppe 2: Jan, Fabrice und Robin). Eine einfache App, mit der man Hausaufgaben mit Fach und Abgabetermin erfassen, nach Termin sortiert anzeigen und abhaken kann. Die Daten bleiben im Browser gespeichert (localStorage). Das Design ist mit **Bootstrap 5** umgesetzt (nur Darkmode).

## Starten
Einfach `index.html` im Browser öffnen (Doppelklick). Man braucht keine Installation, keinen Server und kein Internet, weil Bootstrap lokal im Ordner `lib/` liegt.

## Ordner
```
index.html        Die Seite (Bootstrap-Komponenten)
css/style.css     Eigene Anpassungen (Farben vom Logo, Fach-Farben)
js/storage.js     Speichern/Laden im localStorage
js/tasks.js       Logik: hinzufügen, abhaken, löschen, sortieren
js/app.js         Verbindet die Seite mit der Logik (inkl. Bootstrap-Modal und -Toast)
img/logo.svg      Logo (Schutzengel, die Flügel bilden ein M)
lib/bootstrap/    Bootstrap 5.3.3 (CSS + JS, MIT-Lizenz)
abgabe/           Screenshot und Zusammenfassung für Meilenstein 1
```

## Stand Meilenstein 1
- [x] Aufgabe mit Titel, Fach und Abgabetermin erfassen
- [x] Übersicht sortiert nach Abgabetermin
- [x] Aufgaben als offen/erledigt markieren
- [x] Lokal speichern (localStorage)
- [ ] Nach Fach filtern
- [ ] Stundenplan
- [ ] Erinnerungen
