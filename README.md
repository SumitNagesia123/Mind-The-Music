<div align="center">

# 🎧 Mind The Music

**Next-Gen AI Music Streaming & Audiophile Platform**

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/react-19.0.0-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/vite-7.0.0-646CFF?logo=vite&logoColor=white)

[Live Demo](https://mind-the-music.vercel.app) · [Report Bug](https://github.com/SumitNagesia123/Mind-The-Music/issues) · [Request Feature](https://github.com/SumitNagesia123/Mind-The-Music/issues)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Contact](#contact)

---

## About the Project

Describe the problem, your solution, and why it matters, in 3-5 sentences.

Mind The Music is a high-performance, feature-rich web music streaming & audiophile platform built with **React 19**, **Vite 7**, and the **Web Audio API**. It combines a standalone enterprise SaaS landing page with a music streaming application featuring synchronized karaoke lyrics, a parametric 5-band equalizer, pop-out HD music videos, and real-time daily chart movement trends. The platform addresses the need for a modern, immersive music streaming experience with enterprise-grade aesthetics and high-fidelity audio processing directly in the browser.

## Key Features

- **🏠 Enterprise SaaS Landing Page**: High-contrast dark mode with Montserrat display typography and cyan/purple glassmorphism, hero section with interactive player mockup, and bento grid discovery of global daily top hits
- **🎧 Core Music Streaming Dashboard**: Mainstream & indie search across millions of tracks using Jamendo and iTunes APIs, live genre categories (Top 50 Daily Charts, Pop, Hip-Hop/Rap, Dance/EDM, Country, Rock, R&B/Soul, Alternative/Indie)
- **📊 Real-Time Daily Chart Trend Badges**: Visual indicators for rank position gain (🟢 ▲), drop (🔴 ▼), new entries (✨ NEW), and stable positions (➡️ =)
- **🎤 Synchronized Karaoke Lyrics**: Line-by-line LRC karaoke sync with auto-scroll and manual click seek to jump audio playback to any timestamp
- **🎛️ Parametric 5-Band Audio Equalizer**: Real-time Web Audio API filter nodes (60Hz, 230Hz, 910Hz, 3.6kHz, 14kHz) with 6 sound presets (Flat, Bass Boost, Rock, Pop, Vocal, Jazz) and spectrum analyzer
- **📺 Picture-in-Picture Pop-out HD Music Videos**: YouTube Music Video integration in a 100% synced floating pop-out window while browsing library

## Tech Stack

| Layer      | Technologies              |
| ---------- | ------------------------- |
| Frontend   | React 19, React Router DOM v7 |
| Build Tool | Vite 7                    |
| Audio Engine | Web Audio API (`AudioContext`, `BiquadFilterNode`, `AnalyserNode`) |
| Styling    | Modern CSS3, CSS Variables, Glassmorphism & Micro-animations |
| Data & APIs | Jamendo API, iTunes API, YouTube Player API |

## Architecture

```
Client  →  API Server  →  Database
                ↓
        External Services
```

Add a diagram image (`docs/architecture.png`) if you have one.

## Screenshots

| Home | Dashboard |
| ---- | --------- |
| ![Home](docs/home.png) | ![Dashboard](docs/dashboard.png) |

## Getting Started

### Prerequisites

- Node.js 18+
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/SumitNagesia123/Mind-The-Music.git
cd Mind-The-Music

# 2. Install dependencies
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

The app runs at `http://localhost:5173`.

## Environment Variables

Create a `.env` file (see `.env.example`):

| Variable       | Description                  |
| -------------- | ---------------------------- |
| `VITE_API_BASE` | Base API endpoint URL       |

> Never commit your `.env` file or share real secrets.

## Usage

```bash
npm run dev
```

Show a short example of the input and the expected output.

## API Reference

### Health check

```http
GET /health
```

| Status | Description        |
| ------ | ------------------ |
| `200`  | Service is healthy |

### Example endpoint

```http
POST /api/example
```

| Parameter | Type     | Description          |
| --------- | -------- | -------------------- |
| `name`    | `string` | **Required.** A name |

## Project Structure

```
repo/
├── app/              # Application code
├── tests/            # Test files
├── docs/             # Images and documentation
├── .env.example
├── requirements.txt
├── README.md
└── LICENSE
```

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

## Testing

```bash
pytest
```

## Deployment

Briefly describe where and how the project is deployed, including build and start commands.

## Roadmap

- [x] Initial release
- [ ] Planned feature one
- [ ] Planned feature two

See [open issues](https://github.com/username/repo/issues) for more.

## Contributing

Contributions are welcome.

1. Fork the project
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for details.

## Acknowledgements

- [Original project or library](https://link) (if based on someone else's work)
- Resources or tutorials you used

## Contact

**Your Name** · [LinkedIn](https://linkedin.com/in/your-link) · your@email.com

Project link: [https://github.com/SumitNagesia123/Mind-The-Music](https://github.com/SumitNagesia123/Mind-The-Music)