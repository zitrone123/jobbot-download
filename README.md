**\* MADE WITH AI \***

<br>

# JobBot

JobBot sucht jeden Tag neue Jobs in Österreich, schickt sie dir per Mail und schreibt auf Wunsch Entwürfe für deine Bewerbungen. **JobBot bewirbt sich nie selbst:** Die Bewerbungen liegen als Entwurf in deinem eigenen Postfach. Du liest sie, passt sie an und schickst sie selbst ab.

## Herunterladen

| System | Datei |
|---|---|
| Windows 10/11 (64 Bit) | [JobBot_Setup.exe](https://github.com/zitrone123/jobbot-download/releases/latest/download/JobBot_Setup.exe) |
| Mac (Testversion) | [JobBot_Mac.zip](https://github.com/zitrone123/jobbot-download/releases/latest/download/JobBot_Mac.zip) |
| Android 7 oder neuer, Testversion (Beta) | [JobBot_Android_Beta.apk](https://github.com/zitrone123/jobbot-download/releases/download/android-v0.1.2/JobBot_Android_Beta.apk) |

Die Links für Windows und Mac führen immer zur neuesten Version.

## Installieren unter Windows

1. `JobBot_Setup.exe` öffnen und durchklicken. Admin-Rechte sind nicht nötig.
2. Meldet Windows „Der Computer wurde durch Windows geschützt“: **Weitere Informationen** → **Trotzdem ausführen**. Die Meldung kommt, weil das Programm nicht signiert ist.
3. JobBot über das Startmenü öffnen.

**Update:** JobBot schließen und das neue Setup einfach drüberinstallieren. Deine Einstellungen bleiben erhalten.

## Installieren am Mac

1. [Python 3.12](https://www.python.org/downloads/macos/) installieren (macOS 64-bit universal2 installer).
2. `JobBot_Mac.zip` entpacken, zum Beispiel in „Dokumente“, und `JobBot.command` doppelklicken.
3. Blockiert macOS den Start: Systemeinstellungen → Datenschutz & Sicherheit → ganz unten **Dennoch öffnen**.

Der erste Start dauert 1 bis 2 Minuten. Die Mac-Version ist noch wenig getestet.

## Installieren auf Android: Testversion (Beta)

1. `JobBot_Android_Beta.apk` am Handy herunterladen und öffnen.
2. Android fragt, ob der Browser Apps installieren darf, weil JobBot nicht aus dem Play Store kommt. Einmal erlauben, danach kannst du es wieder ausschalten.
3. **Installieren** antippen.

Die App kann bisher Jobs suchen, merken, ausblenden und die Anzeige öffnen. Bewerbungsschreiben und Entwürfe gibt es nur am Computer. Getestet ist sie bisher nur in einem nachgestellten Handy mit Android 14. Sie braucht kein Konto. Gemerkte Jobs bleiben am Handy, an EURES gehen nur die Suchangaben (siehe Datenschutz).

**Update:** Die App meldet neue Versionen noch nicht selbst. Neue APK von hier laden und drüberinstallieren, gemerkte Jobs bleiben erhalten.

## Das brauchst du (Windows und Mac)

- ein Gmail-Konto mit Bestätigung in zwei Schritten und einem App-Passwort
- deinen Lebenslauf als PDF oder Word-Datei
- nur für Bewerbungsschreiben: einen Schlüssel für [Gemini](https://aistudio.google.com) (kostenlos, ab 18) oder [Claude](https://platform.claude.com) (kostenpflichtig)

Für die Jobsuche selbst brauchst du kein Konto. Alles andere trägst du im Programm unter „Einstellungen“ ein.

## Woher die Jobs kommen

- **EURES**, das Jobportal der EU: kostenlos und ohne Anmeldung. Dort stehen auch die Stellen vom AMS, neue oft erst nach einigen Tagen.
- **Adzuna** (freiwillig): zusätzliche Anzeigen von Firmen und Jobseiten, mit einem eigenen kostenlosen Konto bei [Adzuna](https://developer.adzuna.com).

JobBot ist kein Angebot von EURES, AMS oder Adzuna. Postleitzahlen: [geonames.org](https://www.geonames.org), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), bearbeitet.

## Datenschutz

- Einstellungen und Briefe bleiben auf deinem Computer. Passwörter und Schlüssel liegen in der Windows-Anmeldeinformationsverwaltung oder im Schlüsselbund des Mac.
- Für Bewerbungsschreiben geht dein Lebenslauf an die gewählte KI. Vorher entfernt JobBot Name, Adresse, Telefon, E-Mail und Geburtsdatum. Frühere Arbeitgeber und Schulen bleiben stehen.
- Beim kostenlosen Gemini darf Google die gesendeten Texte für seine KI nutzen, und Mitarbeiter können sie lesen.
- Beim Öffnen sieht JobBot auf dieser Seite nach, ob es eine neuere Version gibt. Persönliche Daten werden dabei nicht mitgeschickt.
- „Feedback geben“ schickt deinen Text von deinem Gmail-Konto an den Entwickler, zusammen mit JobBot-Version und System. Er sieht dabei deine E-Mail-Adresse.
- An EURES gehen nur Suchbegriff, Bundesland und Vollzeit/Teilzeit, keine Angaben zu deiner Person.
- Kennt JobBot deinen Wohnort nicht oder nutzt du Adzuna, schlägt es ihn einmal bei OpenStreetMap nach, um den Umkreis zu messen.

## Feedback

Am einfachsten über den blauen Knopf „Feedback geben“ oben in JobBot (ab Version 3.6.0).

JobBot ist ein privates Projekt und wird ohne Garantie angeboten.
