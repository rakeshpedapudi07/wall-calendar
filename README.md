# Wall Calendar — Interactive Date Range System

A premium, production-grade interactive calendar built with **Next.js 14**, **TypeScript**, and modern UI architecture.

Designed to replicate the feel of a **physical wall calendar** while delivering a highly interactive, accessible, and animated user experience.

---

## Overview

This project is not just a UI component — it is a **state-driven interactive system** that combines:

- Calendar logic  
- Dynamic theming  
- Persistent state  
- Animation-driven UX  

The goal is to deliver a **real-world, production-ready calendar experience** with smooth interactions and clean architecture.

---

## Key Features

### Core Functionality

- Date range selection (start → end → preview)
- Single-day selection support  
- Month navigation with animations  
- Notes system with persistence  
- Fully responsive layout  

### Advanced Capabilities

- Dynamic monthly themes (image + color system)
- Holiday indicators with tooltips  
- Keyboard navigation support  
- Today highlighting  
- Accessibility-compliant grid system  
- Smooth animations using Framer Motion  

---

## System Architecture

```mermaid
flowchart TD
    A[User Interaction] --> B[React Components]
    B --> C[Zustand Store]

    C --> D[Calendar Logic]
    D --> E[Date Utilities]
    D --> F[Theme System]

    C --> G[LocalStorage Persistence]

    B --> H[Framer Motion Animations]
    B --> I[UI Rendering]
```

---

## Interaction Flow

```mermaid
flowchart TD
    A[User Click] --> B[Select Start Date]
    B --> C[Hover Preview]
    C --> D[Select End Date]
    D --> E[Update Range State]
    E --> F[Render UI + Animations]
```

---

## State Management Flow

```mermaid
sequenceDiagram
    participant UI
    participant Store
    participant Storage

    UI->>Store: Update selection
    Store->>Store: Compute range
    Store->>Storage: Persist data
    Store-->>UI: Updated state
```

---

## Tech Stack

| Layer | Technology |
|------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand |
| Animation | Framer Motion |
| Date Utils | date-fns |

---

## Project Structure (Visual)

```mermaid
graph TD
    A[wall-calendar]

    subgraph App
        B[app]
        C[page.tsx]
    end

    subgraph Components
        D[Calendar]
        E[Hero]
        F[Notes]
        G[UI]
    end

    subgraph Logic
        H[hooks]
        I[lib]
        J[store]
    end

    subgraph Types
        K[types]
    end

    A --> B
    A --> D
    A --> E
    A --> F
    A --> G
    A --> H
    A --> I
    A --> J
    A --> K
```

---

## Getting Started

### Installation

```bash
git clone https://github.com/your-username/wall-calendar.git
cd wall-calendar
npm install
npm run dev
```

Open:
http://localhost:3000

---

## Build & Run

```bash
npm run build
npm run start
```

---

## Deployment

Deploy easily on Vercel:

1. Push to GitHub  
2. Import into Vercel  
3. Deploy  

---

## Key Highlights

- Production-ready UI architecture  
- Clean state management (no prop drilling)  
- Accessible and keyboard-friendly design  
- Animation-driven UX  
- Modular and scalable structure  

---

## Design Philosophy

> Build systems, not components.

This project focuses on:
- Clear separation of concerns  
- State-driven UI  
- Minimal re-renders  
- Extensible architecture  

---

## Trade-offs

| Decision | Trade-off |
|--------|----------|
| Framer Motion | Slight bundle size increase |
| localStorage | No cross-device sync |
| Unsplash images | Requires internet |

---

## Future Improvements

- Backend sync for notes  
- Multi-user support  
- Event scheduling system  
- Calendar sharing  
- Dark/light theme toggle  

---

## Author

**Rakesh Pedapudi**  
Frontend Engineering · UI Systems · Product Development  

---

## License

MIT License
