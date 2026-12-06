# Anpfiff – Fußball-Turnierplaner

Moderner Turnierplaner für Hallen- und Rasenturniere – eine einzige HTML-Datei, ohne Anmeldung, ohne Server.
Einfach `index.html` öffnen oder per GitHub Pages bereitstellen und den Link teilen. Alle Daten bleiben lokal im Browser (localStorage).

## Funktionen

- **Mehrere Turniere** verwalten – mit Status (Einrichtung / Läuft / Beendet) und Fortschritt
- **Einrichtungs-Assistent** in 4 Schritten (Teams → Modus → Ablauf → Start) mit Live-Zusammenfassung
- **Teams**: beliebig viele (2–64), Liste einfügen, Beispielteams, Farben, Setzliste, Mischen
- **Drei Modi**
  - *Gruppen + Finalrunde*: 1–8 Gruppen, Verteilung nach Setzliste, Reihenfolge, manuell oder Auslosung, Hin- und Rückspiel, „Weiter pro Gruppe“, beste Nächstplatzierte (z. B. beste Gruppendritte), Spiel um Platz 3, Platzierungsspiele (Platz 5, 7, 9 …)
  - *Liga*: Jeder gegen jeden oder feste Anzahl Spiele, Hin-/Rückrunde, optionale Finalrunde (Top 2/4/8)
  - *K.o.-System*: gesetzt nach Teamliste, automatische Freilose
- **Mehrere Felder** (1–8, benennbar) mit **eigener Hallenzeit pro Feld** (von/bis, Schnellwahl 45/60/90/120 Min): Spiele werden nur im gebuchten Zeitfenster angesetzt
- **Heimfeld je Gruppe**: Ist das Feld belegt oder schließt es, spielt die Gruppe auf freien Feldern weiter (Feldwechsel) – kein Team spielt doppelt, Pausen werden möglichst eingehalten
- **Passt-Prüfung**: „Passt: Ende 11:28, Puffer 12 Min“ oder Warnung mit Vorschlägen zum Antippen (kürzere Spielzeit, weniger Spiele, ohne Platzierungsspiele …)
- **Spiele pro Team**: „Jeder gegen jeden“ oder eine feste Anzahl – jedes Team spielt genau gleich viele Spiele
- **Zeitplan**: Beginn, Spieldauer, Pausen, eigene Dauer für die Finalrunde, Pause davor, Verspätung ±5 Min.
- **Wertung**: Punkte frei wählbar (Standard 3/1/0), Tiebreak „Tordifferenz“ oder „Direkter Vergleich“ zuerst
- **Live-Ansicht**: Anzeigetafel pro Feld, Spieluhr mit Countdown und Abpfiff-Signal, nächste Spiele, letzte Ergebnisse, Siegerpodest mit Konfetti
- **Spielplan** mit Filtern (Feld, Gruppe, Finalrunde, Team), **Tabellen**, **Turnierbaum**
- **Elfmeter-/Neunmeterschießen** bei Unentschieden in K.o.-Spielen
- **Beamer-Modus** im Vollbild für TV oder Leinwand
- **Zuschauer-Link**: kompletter Stand komprimiert im Link, schreibgeschützt – auf Wunsch als eigenes Turnier übernehmen
- **Teilen als Text** (WhatsApp-tauglich), **Drucken/PDF**, **JSON-Export/-Import**, Turnier als Vorlage duplizieren
- Dunkles „Flutlicht“-Design und helles Design, optimiert für Smartphone und Desktop

## Hosting

Die Datei `index.html` in ein GitHub-Repository legen und GitHub Pages aktivieren – fertig. Keine Build-Schritte nötig.

Die App ist eine PWA (Manifest + Service Worker) und funktioniert nach dem ersten Aufruf auch offline in der Halle.
