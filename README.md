# 🎧 Mind The Music — Next-Gen AI Music Streaming & Audiophile Platform

![Mind The Music SaaS Platform](https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80)

**Mind The Music** is a high-performance, feature-rich web music streaming & audiophile platform built with **React 19**, **Vite 7**, and the **Web Audio API**. It combines a standalone enterprise SaaS landing page with a music streaming application featuring synchronized karaoke lyrics, a parametric 5-band equalizer, pop-out HD music videos, and real-time daily chart movement trends.

---

## ✨ Features Overview

### 🏠 1. Enterprise SaaS Landing Page (`/`)
- **Immersive Neon Aesthetics**: High-contrast dark mode with Montserrat display typography and cyan/purple glassmorphism.
- **Hero & Interactive Player Mockup**: Real-time animated equalizer badge (`THE NEXT EVOLUTION OF SOUND`), dual CTAs (`▶ START LISTENING` & `EXPLORE FEATURES`), and live bottom player bar preview.
- **Bento Grid Discovery**: Curated global daily top hits and trend showcases.

### 🎧 2. Core Music Streaming Dashboard (`/app`)
- **Mainstream & Indie Search**: Instant search across millions of tracks using Jamendo and iTunes APIs.
- **Live Genre Categories**: Top 50 Daily Charts, Pop, Hip-Hop/Rap, Dance/EDM, Country, Rock, R&B/Soul, and Alternative/Indie.
- **Auto-Rotating Daily Top 50**: Updated daily with high-definition album artwork.

### 📊 3. Real-Time Daily Chart Trend Badges
- **🟢 ▲ Movement**: Indicates rank position gain.
- **🔴 ▼ Drop**: Indicates rank position drop.
- **✨ NEW Entry**: Highlights new daily chart entries.
- **➡️ = Stable**: Indicates unchanged chart positions.

### 🎤 4. Synchronized Karaoke Lyrics
- **Line-by-Line LRC Karaoke Sync**: Displays synchronized lyrics that highlight line-by-line as the track plays.
- **Auto-Scroll & Manual Click Seek**: Click any line to jump audio playback straight to that timestamp.

### 🎛️ 5. Parametric 5-Band Audio Equalizer
- **Real-Time Web Audio API Filter Nodes**: 60Hz, 230Hz, 910Hz, 3.6kHz, and 14kHz gain sliders.
- **6 Sound Presets**: Flat, Bass Boost, Rock, Pop, Vocal, and Jazz.
- **Spectrum Analyzer**: Live frequency spectrum visualizer.

### 📺 6. Picture-in-Picture Pop-out HD Music Videos
- **YouTube Music Video Integration**: Watch official music videos in a 100% synced floating pop-out window while browsing your library.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, React Router DOM v7
- **Build Tool**: Vite 7
- **Audio Engine**: Web Audio API (`AudioContext`, `BiquadFilterNode`, `AnalyserNode`)
- **Styling**: Modern CSS3, CSS Variables, Glassmorphism & Micro-animations
- **Data & APIs**: Jamendo API, iTunes API, YouTube Player API

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have **Node.js 18+** installed on your system.

### 2. Installation
Clone the repository and install project dependencies:

```bash
git clone https://github.com/SumitNagesia123/Mind-The-Music.git
cd Mind-The-Music
npm install
```

### 3. Running Development Server
Launch the local dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Production Build
To create an optimized production build:

```bash
npm run build
```

---

## 📂 Project Structure

```
Mind-The-Music/
├── public/                 # Static assets & icons
├── src/
│   ├── components/         # Reusable UI components (Sidebar, Topbar, MiniPlayer, Equalizer, Modals)
│   ├── pages/              # LandingPage, Discover, FreeMusic, Radio, Podcasts, Favourites, Playlists, Auth
│   ├── services/           # Jamendo, iTunes, YouTube, & Lyrics services
│   ├── AudioContext.jsx    # Global Web Audio & playback state manager
│   ├── AuthContext.jsx     # Authentication & user session manager
│   ├── App.jsx             # Main application router
│   ├── index.css           # Core design system & global CSS
│   └── main.jsx            # React root entry point
├── package.json
└── vite.config.js
```

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
