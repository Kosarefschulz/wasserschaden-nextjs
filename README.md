# 🚀 Wasserschaden Kalkulator PRO - Next.js 16

Professioneller Kalkulator für Wasserschaden-Sanierung mit modernster Technologie.

## ✨ Features

- ⚡ **Next.js 16** mit App Router
- 🎨 **TypeScript** für Type-Safety
- 💎 **Zustand** für State Management mit LocalStorage Persistence
- 🎭 **Shadcn/UI** + Radix UI für Premium UI Components
- 🌊 **Tailwind CSS** mit Dark Mode & Glassmorphism
- 📊 **Vollständige Kalkulation**: Rückbau, Wiederaufbau, Werkzeug, Angebot
- 🔢 **OSB-Platten Support** (Doppelbeplankung)
- 💰 **Individuelle Preise** pro Position
- 📦 **Export/Import** als JSON
- 🖨️ **Print-optimiert** für PDF-Erstellung

## 🏗️ Tech Stack

- **Framework**: Next.js 16.0.0
- **React**: 19.0.0
- **TypeScript**: 5.x
- **State Management**: Zustand 5.0.2
- **UI Components**: Radix UI + Shadcn/UI
- **Styling**: Tailwind CSS 3.4 + tailwindcss-animate
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge, class-variance-authority

## 📦 Installation

```bash
# Dependencies installieren
npm install

# Development Server starten
npm run dev

# Production Build erstellen
npm run build

# Production Server starten
npm start
```

## 🚀 Quick Start

1. **Dependencies installieren**:
   ```bash
   npm install
   ```

2. **Development Server starten**:
   ```bash
   npm run dev
   ```

3. **Browser öffnen**: [http://localhost:3000](http://localhost:3000)

## 📁 Projektstruktur

```
wasserschaden-nextjs/
├── app/
│   ├── layout.tsx          # Root Layout mit Metadata
│   ├── page.tsx             # Hauptseite mit Tabs
│   └── globals.css          # Global Styles mit Dark Theme
├── components/
│   └── ui/                  # Shadcn/UI Components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── tabs.tsx
├── lib/
│   ├── store.ts             # Zustand Store mit Actions
│   ├── calculations.ts      # Berechnungslogik
│   └── utils.ts             # Utility Functions
├── types/
│   └── index.ts             # TypeScript Interfaces
└── package.json
```

## 🎨 Design System

### Farben (Dark Mode)
```css
--background: 222.2 84% 4.9%      /* Slate 950 */
--primary: 189 94% 43%             /* Cyan 500 */
--secondary: 217.2 32.6% 17.5%    /* Slate 800 */
```

### Features
- **Glassmorphism**: `backdrop-blur-xl` + transparency
- **Gradient Buttons**: Cyan to Blue gradients
- **Smooth Animations**: 300ms transitions
- **Responsive**: Mobile-first design

## 🧮 Kalkulations-Features

### Rückbau
- ✅ Wände (Tapete, Trockenbau, OSB, Fliesen)
- ✅ Böden (Estrich, Fliesen, Teppich, Parkett)
- ✅ Sockelleisten (Kunststoff, Holz, Fliesen)
- ✅ Sanitär (Waschbecken, Urinal, WC, Dusche, Badewanne)
- ✅ Trennwände (WC-Kabinen HPL, Urinal-Trennwände)
- ✅ Sonstiges (individuelle Positionen)

### Wiederaufbau
- ✅ Wände (Tapete, Trockenbau, OSB, Fliesen)
- ✅ Böden (Estrich, Fliesen, Teppich, Parkett, Vinyl)

### Werkzeug & Kosten
- ✅ Werkzeug-Verwaltung (Anzahl, Tage, Preis)
- ✅ Entsorgungskosten (automatisch nach Gewicht)
- ✅ Anfahrtskosten (Pauschale + Kilometer)
- ✅ Materialaufschlag (konfigurierbar)

## 💾 Datenpersistenz

- **LocalStorage**: Automatisches Speichern aller Daten
- **Export/Import**: JSON-Dateien für Backup/Transfer
- **State Management**: Zustand mit Persistence Middleware

## 🚀 Deployment auf Vercel

```bash
# Vercel CLI installieren
npm install -g vercel

# Deployen
vercel --prod
```

Oder via GitHub Integration:
1. Push zu GitHub
2. Vercel mit GitHub Repository verbinden
3. Auto-Deploy bei jedem Push

## 📝 To-Do / Erweiterungen

- [ ] Komplette Rückbau-Forms
- [ ] Komplette Wiederaufbau-Forms
- [ ] Werkzeug-Forms
- [ ] Angebot-PDF Generation
- [ ] Google Drive Integration
- [ ] Multi-Language Support (DE/EN)
- [ ] PWA Support
- [ ] E-Mail Versand von Angeboten

## 📄 Lizenz

MIT License - siehe [LICENSE](LICENSE)

## 👨‍💻 Autor

**Sergej Schulz**

---

**🚀 Generated with [Claude Code](https://claude.com/claude-code)**

**Co-Authored-By: Claude <noreply@anthropic.com>**
