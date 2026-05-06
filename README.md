# 🌙 Tuka – Islamisches 3D-VR-Werte-Abenteuer

> Ein 3D-/VR-Lernspiel für Kinder der **Aplerbecker Grundschule** in Dortmund (Sölde & Applerbeck).
> Ähnlich wie Pokémon – aber statt Monster zu fangen, entdeckst du islamische Werte!

---

## 🎮 Spielkonzept

Kinder erkunden eine 3D-Nachbarschaft, die Sölde und Applerbeck in Dortmund nachempfunden ist. Auf ihrer Reise begegnen sie leuchtenden **Noor-Wesen** – jedes steht für einen islamischen Wert. Bei jeder Begegnung lernst du:

- Was der Wert bedeutet
- Einen Hadith oder Quran-Vers dazu
- Beantwortest eine Frage und sammelst die Wertkarte

---

## 🌟 Islamische Werte im Spiel

| Zeichen | Name | Arabisch | Deutsch |
|---------|------|----------|---------|
| ✨ | Sidq | الصدق | Ehrlichkeit |
| 💚 | Rahma | الرحمة | Barmherzigkeit |
| 🌙 | Sabr | الصبر | Geduld |
| 🌟 | Shukr | الشكر | Dankbarkeit |
| 💙 | Ikram | الإكرام | Respekt |
| 🔑 | Amanah | الأمانة | Vertrauen |

---

## 🗺️ Karte der Spielwelt

Die 3D-Welt enthält:
- 🏫 **Aplerbecker Grundschule** – Ausgangspunkt des Abenteuers
- 🕌 **Moschee** – mit Minarett und Kuppel
- 🌳 **Spielpark Sölde** – mit Rutsche, Schaukel und Sandkasten
- 📚 **Bücherei** – im Herzen des Viertels
- Straßen, Häuser und Bäume wie in der echten Nachbarschaft

---

## 🚀 Spielen

### Im Browser starten (empfohlen)

Einfach `index.html` in einem modernen Browser öffnen – **keine Installation nötig**.

```bash
# Lokaler Server (optional, für beste Erfahrung)
python3 -m http.server 8000
# Dann: http://localhost:8000
```

### VR-Modus

Das Spiel unterstützt **WebXR** – mit einer VR-Brille (z. B. Meta Quest) auf das VR-Symbol klicken.

---

## 🎮 Steuerung

| Aktion | Beschreibung |
|--------|-------------|
| **WASD** | Bewegen |
| **Maus ziehen** | Umschauen |
| **Annähern** | Automatische Begegnung mit Wesen |
| **📖 Sammlung** | Gesammelte Wertkarten anzeigen |
| **VR-Button** | Vollständiger VR-Modus |

---

## 📁 Projektstruktur

```
Tuka/
├── index.html          # Hauptspiel (A-Frame 3D/VR-Szene + UI)
├── src/
│   ├── style.css       # Spielstil (UI, HUD, Panels)
│   ├── game.js         # Spiellogik (Begegnungen, XP, Sammlung)
│   └── data/
│       └── values.js   # Islamische Werte, Fragen, Positionen
└── README.md
```

---

## 🔧 Technologie

- **[A-Frame](https://aframe.io/)** 1.5 – WebXR 3D/VR Framework
- **Vanilla JavaScript** – Spiellogik
- **CSS3** – UI & Animationen
- **localStorage** – Fortschrittsspeicherung

---

## 🤲 Pädagogische Ziele

Das Spiel vermittelt islamische Werte auf spielerische Weise:

1. **Sidq (Ehrlichkeit)** – Kinder lernen, die Wahrheit zu sagen
2. **Rahma (Barmherzigkeit)** – Mitgefühl und Hilfsbereitschaft
3. **Sabr (Geduld)** – Ruhe bewahren in schwierigen Situationen
4. **Shukr (Dankbarkeit)** – Dankbar sein für Gottes Gaben
5. **Ikram (Respekt)** – Respekt gegenüber Alt und Jung
6. **Amanah (Vertrauen)** – Versprechen halten und Vertrauen verdienen

Jeder Wert wird durch einen **Quran-Vers oder Hadith** belegt und durch eine **altersgerechte Situationsfrage** vertieft.

---

*Entwickelt für die Kinder der Aplerbecker Grundschule, Dortmund 🌿*
