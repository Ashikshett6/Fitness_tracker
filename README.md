# Fitness Tracker

Full-stack fitness tracker: React frontend (this repo) + Spring Boot API.

**Live app:** [https://Ashikshett6.github.io/Fitness_tracker/](https://Ashikshett6.github.io/Fitness_tracker/)

## Features

- Dashboard: total calories and workouts
- Log food with name and calories
- Dark UI (MUI), responsive layout

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

### Backend API

The UI calls `http://localhost:8080` by default. Start your Spring Boot backend, or set:

```bash
# .env.local
REACT_APP_API_BASE_URL=http://localhost:8080
```

Endpoints used: `GET /workout/dashboard`, `POST /food`.

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

Pushes to `main` deploy automatically via GitHub Actions (`.github/workflows/deploy.yml`).

After the first successful workflow run, enable **Pages** in the repo: **Settings → Pages → Source: GitHub Actions**.

## Tech stack

- React 19, Material UI, Axios
- Spring Boot + MySQL (backend, separate project)
