# Smart School Planner

Schulprojekt im Modul M431 von Gruppe 2 (Jan, Fabrice und Robin).

Mit der App kann man Hausaufgaben mit Fach und Abgabetermin eintragen. Die Aufgaben werden nach Termin sortiert und man kann sie abhaken. Gespeichert wird alles im localStorage vom Browser. Für das Design benutzen wir Bootstrap 5 (nur Darkmode).

## Starten
`index.html` im Browser öffnen. Bootstrap ist im Ordner `lib/` gespeichert, darum braucht man kein Internet.

## Ordner
- `index.html`: die Seite
- `css/style.css`: eigene Farben und kleine Anpassungen
- `js/storage.js`: speichern und laden
- `js/tasks.js`: hinzufügen, abhaken, löschen, sortieren, filtern
- `js/timetable.js`: Stundenplan (Lektionen hinzufügen, löschen, sortieren)
- `js/timetable-view.js`: zeigt den Stundenplan an
- `js/reminders.js`: Erinnerungen und Einstellungen
- `js/app.js`: verbindet die Seite mit dem JavaScript
- `img/logo.svg`: unser Logo (Schutzengel)
- `lib/bootstrap/`: Bootstrap 5.3.3
- `abgabe/`: PDF und Screenshot für Meilenstein 1

## Stand
- [x] Aufgabe mit Titel, Fach und Abgabetermin erfassen
- [x] Übersicht nach Abgabetermin sortiert
- [x] Aufgaben als offen/erledigt markieren
- [x] Lokal speichern
- [x] Nach Fach filtern
- [x] Stundenplan
- [x] Erinnerungen (mit Einstellungen)
