# Asliddin Choriyev — Developer Portfolio & CV

Personal developer portfolio and multilingual CV for **Asliddin Choriyev**, **Junior Software Developer** based in Uzbekistan.

Developing practical software applications across web, mobile, and automation — combining independent programming fundamentals (`React`, `JavaScript`, `HTML`, `CSS`, `Python`, `C++`) with official documentation and AI-assisted development workflows.

- **Education:** University of Digital Economics and Agrotechnologies (UDEA), Uzbekistan · **Programme: IT for Business** (`Foundation in Digital Technologies — Year 1`) · Academic collaboration: Coventry University, United Kingdom · Full-time · English.
- **Contact:** `asliddinchoriyev0828@gmail.com` · `+998 88 810 08 28` · [asliddin-choriyev.uz](https://asliddin-choriyev.uz) · [github.com/Asliddin-Choriyev](https://github.com/Asliddin-Choriyev) · [@Choriyev_Asliddin](https://t.me/Choriyev_Asliddin).

## Projects (8 Entries)

1. **Business Worlds** *(Fully working)* — Interactive web-based retail management simulation built with React, TypeScript, Vite, and Vitest.
2. **QuizBot** *(Fully working)* — Python, aiogram 3, SQLite, and `openpyxl` Telegram bot for individual timed quizzes, validated Excel/CSV question imports, mistake review, and Excel score exports (group quiz mode disabled).
3. **DayOS Mobile** *(Fully working)* — Personal React Native and Expo daily planner installed and used on an Android phone for tasks, weekly goals, class schedules, and 12-city Uzbekistan prayer-time reminders.
4. **Qur'on Karim** *(Fully working)* — Personal React Native, Expo, TypeScript, and SQLite mobile app for Quran reading with translations, offline verse audio downloads, memorization tracking, and daily prayer times.
5. **UDEA Edulab Telegram Bot** *(Fully working)* — Independent student-built Telegram tool integrating with Edulab LMS for schedules, grades, deadlines, and course PDFs in `UZ`/`EN`/`RU` with encrypted session tokens and `/delete_my_data` *(not an official UDEA product; public release awaits university permission)*.
6. **UZEX AI Agent** *(Partially working)* — Flask, SQLite, and Pandas web prototype connecting an OpenAI-compatible LLM API (`Gemini 2.5 Flash` default) to run natural-language lookups over a synthetic commodity sample dataset *(independent demo, not official UZEX data; live queries require external dataset files and an API key)*.
7. **Lingua Buddy** *(Partially working)* — Early-stage 1:1 language-exchange MVP built with React, Node.js/Express, Socket.IO, and browser WebRTC to match active sessions in memory for basic video call testing *(no user accounts, database, or TURN servers yet)*.
8. **Taxi Platform** *(In development)* — Map-based multi-role ride-booking web prototype (React, TypeScript, Tailwind CSS, Leaflet, Express, SQLite) with implemented map views and demo fare rules; complete trip flows, production authentication, and deployment remain planned.

## Multilingual Support & CV (`EN` · `UZ` · `RU`)

- **Complete Localization (`src/i18n/`):** English, Uzbek, and Russian coverage across navigation, Hero, Projects, project detail modals, Technical skills, About (`What I build`), Education, Contact (`Let's connect`), interactive CV (`#/cv`), metadata, and 404 views.
- **Synchronized CV & Downloadable PDFs (`public/`):**
  - `Asliddin-Choriyev-CV-EN.pdf`
  - `Asliddin-Choriyev-CV-UZ.pdf`
  - `Asliddin-Choriyev-CV-RU.pdf`

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** Hash-based routing (`#/cv` for interactive CV, `#/projects/<slug>` for project detail modals, and custom 404 handling)

## Running Locally

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
