# Blue Sparrow — Art Marketplace

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![REST API](https://img.shields.io/badge/REST_API-173B42?style=for-the-badge)

## Overview

Blue Sparrow is a modern, multilingual art marketplace designed to connect art enthusiasts with original artworks through an elegant and intuitive digital experience.

The frontend integrates with an ASP.NET Core REST API and provides a responsive interface for artwork discovery, browsing, and order placement.

## Key Features

- Dynamic artwork catalog powered by a REST API
- Responsive layout for desktop, tablet, and mobile devices
- Azerbaijani and English language support
- Artwork search and availability filtering
- Price-based and chronological sorting
- Interactive artwork image gallery
- Full-screen image preview with navigation controls
- Dynamic homepage slider
- Artwork order placement
- Reusable React components
- Loading, empty, and error states

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| JavaScript | Application logic |
| Vite | Development and build tooling |
| React Router | Client-side navigation |
| Context API | Shared application state |
| CSS3 | Responsive styling |
| Lucide React | Interface icons |
| React Icons | Social media icons |
| REST API | Backend communication |
| Git & GitHub | Version control |

## Project Architecture

The application follows a modular frontend architecture, separating UI components, application state, API communication, localization, and page-level functionality.

```text
drawing/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── locales/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

## System Architecture

```mermaid
flowchart LR
    User[Customer] --> Frontend[React Frontend]
    Frontend <-->|REST API| Backend[ASP.NET Core API]
    Admin[Admin Panel] <-->|REST API| Backend
    Backend <--> Database[(PostgreSQL)]
    Backend <--> Media[Artwork Media Storage]
```

This repository contains the public-facing frontend of the Blue Sparrow platform.

## Getting Started

### Clone the repository

```bash
git clone https://github.com/Umidshamdin/bluesparrow-frontend.git
cd bluesparrow-frontend/drawing
```

### Install dependencies

```bash
npm install
```

### Environment configuration

Create or update the local environment configuration:

```env
VITE_API_BASE_URL=http://localhost:5090
```

Make sure the backend API is running before starting the frontend.

### Start the development server

```bash
npm run dev
```

### Create a production build

```bash
npm run build
```

## Engineering Highlights

- Separation of concerns between presentation, state management, and API services
- Reusable and maintainable component structure
- Server-side filtering and pagination
- Environment-based API configuration
- Responsive image handling and gallery navigation
- Multilingual user experience
- Keyboard-accessible interface controls

## Roadmap

- Automated frontend testing
- Continuous integration
- Further performance optimization
- Enhanced accessibility
- Production deployment

## Project Status

Active development.

## Author

**Umid Shamdinli**

Full Stack Software Developer

[GitHub Profile](https://github.com/Umidshamdin)

---

Blue Sparrow — Where art meets technology.
