# Stempeluhr

Zeiterfassung für die Masterarbeit als Web-App (PWA) fürs iPhone. Du brauchst keinen App Store und keinen Server. Nach dem ersten Öffnen läuft sie auch offline.

## Installation (ca. 5 Minuten)

1. **Repo anlegen:** Lege auf GitHub ein neues Repository an, z. B. `stempeluhr`, und mach es **öffentlich**.
   Nur der Code ist dann öffentlich. Deine Zeiten liegen ausschließlich auf deinem iPhone.
   (Für GitHub Pages mit einem privaten Repo brauchst du soweit ich weiß GitHub Pro. Das gibt es für Studierende über das Student Developer Pack gratis.)
2. **Dateien hochladen:** Über *Add file → Upload files* lädst du alle Dateien aus diesem Ordner hoch:
   `index.html`, `sw.js`, `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`
3. **Pages aktivieren:** Unter *Settings → Pages → Build and deployment* wählst du *Deploy from a branch*, dann `main` / `(root)`, und klickst auf *Save*.
   Nach 1–2 Minuten läuft die App unter `https://DEIN-NAME.github.io/stempeluhr/`
4. **Aufs iPhone holen:** Öffne die URL in **Safari** und tippe auf *Teilen → Zum Home-Bildschirm → Hinzufügen*.
5. Stempel ab jetzt **nur noch über das Icon**. Safari-Tab und installierte App haben getrennte Speicher.

## Funktionen

- **Ein-/Ausstempeln** mit einem großen Taster. Der Ring füllt sich mit deinem Tagessoll.
- **Pausen** werden live von der Nettozeit abgezogen.
- **Tätigkeiten** (z. B. Literatur, Modellierung & Code, Schreiben, Meetings) lassen sich frei umbenennen. Ein Wechsel während der Arbeit startet automatisch eine neue Session.
- **Ort:** Büro oder Homeoffice
- **Arbeitsjournal:** Beim Ausstempeln notierst du kurz, was du geschafft hast. Das hilft beim Schreiben und vor Betreuer-Meetings.
- **Verlauf** nach Monat. Jeder Eintrag lässt sich antippen und bearbeiten. Vergessene Stempel trägst du nach (mit Prüfung auf Überschneidungen).
- **Auswertung:** Fortschritt bis zur Abgabe, Gesamtstunden, Überstunden-Saldo, Zeit pro Tätigkeit und Wochenübersicht
- **Soll/Ist:** Wochenstunden und Arbeitstage sind einstellbar. Feiertage in Baden-Württemberg und eingetragene freie Tage (Urlaub, krank) zählen nicht zum Soll.
- **Pausen-Hinweise** nach Arbeitszeitgesetz und eine Warnung, wenn du vergessen hast auszustempeln
- **Schnell korrigieren:** „Pause vergessen? Nachtragen“ (Dauer antippen, Ende = jetzt), „Begann früher: −5/−10/−15/−30“ während einer Pause, „Früher angefangen?“ beim Einstempeln, „Schon früher Feierabend gemacht?“ beim Ausstempeln, Pausen-Chips (0–60 min) beim Bearbeiten. Fehlt laut Arbeitszeitgesetz Pause, bietet die App sie mit einem Tipp zum Abziehen an.
- **Automatisch stempeln:** Ein Kurzbefehl (Ankommen/Verlassen oder Fokus an/aus) schreibt „ein“/„aus“ als Kommentar in ein Issue deines privaten GitHub-Repos. Die App übernimmt das beim Öffnen mit der exakten Uhrzeit. Einrichtung: in der App unter *Optionen → Automatisch stempeln → So richtest du es ein*.
- **Rückgängig** nach jeder Aktion. „Alle Einträge löschen“ geht nur durch 2 Sekunden Gedrückthalten.
- **Bedienung wie eine native iOS-App:** Dialoge kommen als Bottom-Sheets und lassen sich nach unten wegwischen, Taster reagieren sofort beim Drücken, Hinweise lassen sich ebenfalls wegwischen. Mit „Bewegung reduzieren“ gibt es nur sanfte Überblendungen.
- **Export:** CSV für Excel und JSON-Backup über das iOS-Teilen-Menü, z. B. in iCloud Drive. Das Backup lässt sich wieder laden.

## Wichtig: Backups

Die Daten liegen nur lokal in der App. Wenn du das Icon löschst, sind sie nach meinem Kenntnisstand mit weg. Sichere deshalb etwa einmal pro Woche ein Backup (*Optionen → Backup sichern*). Die App erinnert dich daran.

## Updates

1. Ersetze die geänderten Dateien im Repo und zähle in `sw.js` die Version hoch (aktuell `stempeluhr-v6`).
2. Warte 1–2 Minuten, bis GitHub Pages neu veröffentlicht hat (Tab *Actions*, grüner Haken bei „pages build and deployment“).
3. Schließ die App auf dem iPhone **komplett**: im App-Umschalter nach oben wegwischen. Nur zum Home-Bildschirm wechseln reicht nicht, dann lädt iOS die App nicht neu.
4. Öffne sie wieder. Unter *Optionen* steht unten die Versionsnummer.

Deine Daten bleiben dabei erhalten.

## Auf mehreren Home-Bildschirmen (Fokus)

Füge die App **nicht** ein zweites Mal über Safari hinzu: Jede Installation hat ihren eigenen, leeren Speicher. Stattdessen:
- die Stempeluhr ins **Dock** legen (das Dock ist auf allen Seiten sichtbar, auch im Fokus), oder
- unter *Einstellungen → Fokus → Arbeiten → Home-Bildschirm* die Seite mit der Stempeluhr zusätzlich auswählen, oder
- das Icon aus der **App-Mediathek** auf die zweite Seite ziehen (falls die Stempeluhr dort auftaucht) – das ist dieselbe App mit denselben Daten.

## Tipp: Erinnerung beim Ankommen

In der iOS-App **Erinnerungen** kannst du eine ortsbasierte Erinnerung anlegen, z. B. „Einstempeln“ beim Ankommen am Institut und „Ausstempeln“ beim Verlassen. Dann vergisst du keinen Stempel.
