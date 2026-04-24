# 🌍 TravelMind AI 

A premium, full-stack travel planning application built with a modern "dark-first" design language. TravelMind AI helps users discover global destinations, generate dynamic day-by-day itineraries, and manage their trips in a centralized dashboard.

![TravelMind AI Prototype](https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop)

## ✨ Features

- **Cinematic Landing Page:** Looping video hero with Framer Motion scroll animations.
- **AI Trip Planner Wizard:** A multi-step form to capture destinations, dates, budgets, and interests.
- **Dynamic Itinerary Generator:** An animated timeline tracking daily activities, fully synced with an interactive, per-slot OpenStreetMap.
- **Destination Explorer:** Interactive cards with parallax effects to explore top global locations like Kyoto, Santorini, and Reykjavik.
- **Centralized Dashboard:** Track upcoming trips, check off travel preparation lists, and view trip readiness progress.

## 🛠 Tech Stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Express.js, TypeScript (Included in Monorepo, prepared for API integrations)
- **Architecture:** NPM Workspaces Monorepo (`apps/web`, `apps/api`)
- **Maps:** Leaflet & OpenStreetMap (No API keys required!)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

### Prerequisites

You will need the following installed on your machine:
- **Node.js** (v20 or higher recommended)
- **npm** (Node Package Manager)

### Installation

1. **Clone the repository** (or download the ZIP file and extract it):
   ```bash
   git clone https://github.com/your-username/travelmind-ai.git
   cd travelmind-ai
   ```

2. **Install dependencies** across the entire monorepo:
   ```bash
   npm install
   ```

### Running the App Locally

To start both the Next.js frontend and the Express backend simultaneously:

```bash
npm run dev
```

- The **Frontend Web App** will be available at: `http://localhost:3000`
- The **Backend API** will be available at: `http://localhost:3001`

*(Note: The frontend will automatically compile Tailwind CSS on the first run, which may take a few seconds).*

## 📁 Project Structure

This project uses an NPM Workspaces monorepo structure:

```
travelmind-ai/
├── apps/
│   ├── web/               # Next.js frontend application
│   │   ├── src/app/       # Routes (/, /plan, /destinations, /itinerary, /dashboard)
│   │   ├── tailwind.config.js
│   │   └── package.json
│   └── api/               # Express.js backend application
│       ├── src/index.ts   
│       └── package.json
├── packages/
│   └── shared/            # Shared TypeScript types between web and api
├── package.json           # Root workspace configuration
└── README.md
```

## 🎨 Design System

TravelMind AI uses a custom styling configuration:
- **Primary Background:** Deep Navy (`#0A0F1E`)
- **Accents:** Electric Blue (`#1A6B8A`) & Gold (`#E8A020`)
- **Components:** Extensive use of `backdrop-blur` glassmorphism (`.glass`, `.glass-card`)

## 📄 License
This project is open-source and available under the MIT License.
