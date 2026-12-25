# Datenschutzerklärung von JobBot Österreich

Stand: 25. Dezember 2026

JobBot Österreich (kurz: JobBot) ist ein privates, kostenloses Projekt. Fragen zum Datenschutz: jobbot.feedback@gmail.com

## Kurz gesagt

JobBot läuft auf deinem Gerät. Es gibt keinen JobBot-Server, keine Werbung und keine Auswertung deines Verhaltens. Der Entwickler bekommt deine Daten nicht. Einzige Ausnahme: Du schickst ihm selbst ein Feedback.

## Anmeldung mit Google

Meldest du dich mit Google an, fragt JobBot nach diesen Rechten:

| Recht | Wofür |
|---|---|
| deine E-Mail-Adresse (`openid`, `email`) | damit JobBot weiß, an wen es deine Übersicht schickt |
| Entwürfe verwalten und E-Mails senden (`gmail.compose`) | um Bewerbungen als Entwurf in dein Postfach zu legen, dir die Übersicht zu schicken und dein Feedback zu senden, wenn du auf den Knopf klickst |
| E-Mails ansehen (`gmail.readonly`), ab Version 0.4.8 und nur auf Wunsch | um abgeschickte Bewerbungen und Antworten zu erkennen. JobBot fragt erst danach, wenn du diese Funktion einschaltest |

- JobBot schickt **nie selbst eine Bewerbung** an eine Firma.
- Ohne die Postfach-Prüfung (siehe unten) liest JobBot über diese Anmeldung keine Mails.
- Dein Google-Passwort sieht JobBot nicht. Du gibst es nur bei Google ein.
- Gespeichert werden nur deine E-Mail-Adresse und der Zugang, den Google ausstellt. Der Zugang liegt im geschützten Speicher deines Geräts (Windows-Anmeldeinformationsverwaltung oder Schlüsselbund des Mac).
- Daten aus deinem Google-Konto werden nicht verkauft, nicht für Werbung verwendet, nicht an eine KI geschickt und nicht an andere weitergegeben.

Die Nutzung von Daten aus Google-Diensten hält sich an die [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), einschließlich der Anforderungen zur eingeschränkten Nutzung („Limited Use“).

**Zugang löschen:** in JobBot unter „Einstellungen“ → „E-Mail (Gmail)“ auf „Abmelden“ und dann auf „Speichern“ klicken, oder jederzeit in deinem [Google-Konto](https://myaccount.google.com/connections).

## Was auf deinem Gerät liegt

Einstellungen, persönliche Angaben, Briefe, gemerkte Anzeigen und die Übersicht deiner Bewerbungen. Passwörter und Schlüssel liegen im geschützten Speicher des Geräts. Das alles bleibt dort, bis du es löschst. Ab Version 0.5.0 geht das auf einmal: „Einstellungen“ → „Mehr“ → „Alle Daten löschen“.

## Wohin JobBot Daten schickt

| Dienst | Was | Wann |
|---|---|---|
| EURES (EU-Jobportal) | Suchbegriff, Bundesland, Vollzeit/Teilzeit | bei jeder Suche |
| Adzuna | Suchbegriff, Ort und Umkreis, dein Adzuna-Zugang | nur, wenn du ein Adzuna-Konto einträgst |
| OpenStreetMap | dein Wohnort (nur der Ort) | einmal, falls JobBot ihn nicht kennt oder du Adzuna nutzt |
| Webseiten von Firmen und der Bewerbungslink aus der Anzeige | nichts über dich, die Seite wird nur geöffnet | um Anschrift und E-Mail-Adresse der Firma zu finden |
| Google Gemini oder Anthropic Claude | Lebenslauf, Stellenanzeige und deine freiwilligen Angaben zum Brief, ab Version 0.5.0 auch dein Text bei „In einem Satz“ (dein eigener Wohnort wird vorher ersetzt) | nur, wenn du die KI-Hilfen einschaltest. Mit „Auf diesem Computer“ bleiben die Bewerbungsschreiben samt Lebenslauf bei dir. |
| Ollama (Modell-Download) | nichts über dich, das Sprachmodell wird nur geladen | nur, wenn du auf „Modell laden“ klickst |
| Gmail oder dein Mail-Anbieter | deine Entwürfe und Mails | beim Senden |
| GitHub | nichts über dich, nur die Frage nach einer neuen Version | beim Öffnen und bei Updates |

Wie bei jeder Verbindung im Internet sehen diese Dienste deine IP-Adresse.

**Zur KI:** Vor dem Senden entfernt JobBot Name, Adresse, Telefon, E-Mail und Geburtsdatum. Frühere Arbeitgeber und Schulen bleiben stehen, ganz anonym ist der Text also nicht. Beim kostenlosen Gemini darf Google die Texte für seine KI nutzen, und Mitarbeiter können sie lesen.

## Postfach-Prüfung (freiwillig)

Am Computer kann JobBot dein Postfach nach Antworten auf deine Bewerbungen durchsuchen. Das ist am Anfang ausgeschaltet. Es geht mit einem App-Passwort oder, ab Version 0.4.8, mit der Google-Anmeldung und dem zusätzlichen Leserecht.

- Bei gesendeten Mails liest JobBot nur Datum, Betreff, Empfänger und technische Kennungen der Mail.
- Ganze Mails liest JobBot nur, wenn sie zu einer deiner Bewerbungen gehören oder von der Firma kommen. Anhänge werden nicht ausgewertet.
- Gespeichert werden nur Absender, Betreff, Tag und technische Kennungen, und zwar nur auf deinem Gerät.
- JobBot ändert und löscht dabei nichts, und kein Text aus deinen Mails geht an eine KI.

**Leserecht zurücknehmen:** die Funktion ausschalten und in den Einstellungen auf „Neu anmelden“ und „Speichern“ klicken. Ganz löschen kannst du den Zugang wie oben beschrieben.

## Feedback

„Feedback geben“ schickt deinen Text, die JobBot-Version und dein System an den Entwickler. Er sieht dabei deine E-Mail-Adresse und nutzt sie nur, um dir zu antworten. Auf Wunsch löscht er die Mail.

## Deine Rechte

Für Daten, die der Entwickler von dir hat (nur Feedback-Mails), kannst du Auskunft, Berichtigung und Löschung verlangen. Schreib dafür an die Adresse oben. Du kannst dich auch bei der österreichischen [Datenschutzbehörde](https://www.dsb.gv.at) beschweren.

## Änderungen

Ändert sich etwas, wird diese Seite angepasst und das Datum oben erneuert.
