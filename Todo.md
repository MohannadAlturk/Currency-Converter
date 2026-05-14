# Claude Code – Projektbriefing

## Projektname
**Live Währungsrechner (EUR / USD / SYP)**

---

# Ziel

Baue eine **extrem einfache, schnelle und responsive Web-App**, die nur für diese 3 Währungen gedacht ist:

- **Euro (EUR)**
- **US-Dollar (USD)**
- **Syrische Lira (SYP)**

Die App soll so simpel sein, dass ein Nutzer sie lieber öffnet als Google.

Fokus:

- Sofort nutzbar
- Keine unnötigen Klicks
- Kein Button zum Berechnen nötig
- Live-Berechnung während der Eingabe
- Mobile First
- Sehr schneller Seitenaufbau
- Minimalistisches modernes Design

---

# Kernfunktion

Der User öffnet die Web-App und sieht direkt:

## 1. Auswahl der Ausgangswährung

Drei große auswählbare Buttons:

- EUR
- USD
- SYP

Nur eine kann aktiv sein.

Die aktive Währung ist klar hervorgehoben.

Beispiel:

```txt
[ EUR ] [ USD ] [ SYP ]
```

Aktive Auswahl visuell deutlich markieren.

---

## 2. Sofortiger API-Abruf

Sobald der User eine Währung auswählt:

- Sofort aktuelle Wechselkurse abrufen
- Daten lokal speichern
- Rechner ist direkt bereit

Keine weitere Nutzeraktion nötig.

---

## 3. Live-Eingabe

Darunter ein großes Eingabefeld.

Beispiel:

```txt
100
```

Während der Nutzer tippt:

- sofort rechnen
- ohne Enter
- ohne Ladebutton
- ohne Verzögerung

Debounce maximal 100ms falls nötig.

---

## 4. Sofortige Ausgabe der anderen zwei Währungen

Wenn EUR gewählt ist und User tippt:

```txt
100
```

Dann sofort anzeigen:

```txt
100 EUR entspricht heute:

91.34 USD
1,320,000 SYP
```

---

## 5. Transparente Kursanzeige

Unter dem Ergebnis immer anzeigen:

Beispiel:

```txt
Heutiger Kurs:
1 EUR = 1.09 USD
1 EUR = 13,200 SYP
Stand: 14. Mai 2026, 16:42
```

Wenn USD gewählt:

```txt
1 USD = ... EUR
1 USD = ... SYP
```

Wenn SYP gewählt:

```txt
1 SYP = ... EUR
1 SYP = ... USD
```

Immer passend zur gewählten Basiswährung.

---

# API

Nutze eine kostenlose Wechselkurs-API.

Empfohlen:

## exchangerate.host

Endpoint:

```txt
https://api.exchangerate.host/latest?base=EUR&symbols=USD,SYP
```

Dynamisch je nach Auswahl:

EUR → USD,SYP  
USD → EUR,SYP  
SYP → EUR,USD

Fehler sauber behandeln.

Fallback-Anzeige:

```txt
Kurse konnten nicht geladen werden.
Bitte später erneut versuchen.
```

---

# Technologie (so simpel wie möglich)

Nutze exakt:

- **Next.js (App Router)**
- **TypeScript**
- **TailwindCSS**
- native fetch
- keine zusätzliche State-Library
- kein Redux
- kein schweres UI-Framework

State nur mit:

- useState
- useEffect
- useMemo

Einfach halten.

---

# Architektur

## Komponenten

### CurrencySelector.tsx

Verantwortlich für:

- Währungsauswahl
- Active State
- Wechsel der Basiswährung

---

### ConverterInput.tsx

Verantwortlich für:

- numerische Eingabe
- sofortige Änderung

---

### ConversionResults.tsx

Zeigt:

- Umrechnungsergebnisse
- Formatierung
- große klare Zahlen

---

### ExchangeInfo.tsx

Zeigt:

- aktuelle Kurse
- Timestamp
- API-Status

---

### page.tsx

Orchestriert alles.

---

# UX Anforderungen

Die App muss sich auf Handy perfekt anfühlen.

Mobile Priorität.

## Layout

Vertikal gestapelt:

1. Titel
2. Währungsauswahl
3. Eingabe
4. Ergebnisse
5. Kursdetails

---

## Designstil

Modern, clean, minimal.

Nutze:

- viel whitespace
- große Buttons
- große Schrift
- klare Kontraste
- sanfte Rundungen
- leichte Schatten

Keine überladenen Effekte.

---

## Farben

Neutral professionell:

- Weiß / dunkles Grau
- Akzentfarbe Blau

Dark Mode optional.

---

## Touchfreundlichkeit

Buttons mindestens:

```txt
48px Höhe
```

Input groß genug für mobiles Tippen.

Automatisch Fokus setzen beim Währungswechsel.

Mobile Keyboard soll sofort Zahleneingabe erlauben:

```tsx
inputMode="decimal"
```

---

# Performance

Muss extrem schnell wirken.

Anforderungen:

- API nur bei Währungswechsel
- keine unnötigen Requests
- Cache letzter Response
- keine Page Reloads
- sofortiges Rendering

---

# Zahlenformatierung

Nutze Intl.NumberFormat.

Beispiele:

EUR/USD:

```txt
100.45
```

SYP:

```txt
1,234,567
```

Immer sauber lokal formatiert.

---

# Edge Cases

Behandle:

## Leere Eingabe

Zeige:

```txt
0
```

## Ungültige Eingabe

Ignorieren / bereinigen.

## API Fehler

Nutzerfreundliche Fehlermeldung.

## Langsame API

Loader:

```txt
Aktuelle Kurse werden geladen ...
```

---

# Deployment

Für einfache Veröffentlichung optimieren:

**Vercel**

Projekt muss direkt deploybar sein.

---

# Erwartetes Endergebnis

Wenn ich die Seite öffne, soll ich innerhalb von 1 Sekunde:

- Währung auswählen
- Zahl tippen
- sofort live Ergebnis sehen
- direkt aktuelle Kurse verstehen

Ohne Denken. Ohne Klicks. Ohne Enter.

Genau wie ein Taschenrechner – nur für EUR / USD / SYP.

---

# Wichtig

Code bitte:

- sauber
- gut kommentiert
- production-ready
- modern
- verständlich
- keine unnötige Komplexität

Baue die vollständige App direkt.

