# Fitness Tracker

A modern fitness tracking web app built with React and Vite. It helps users follow workouts, monitor nutrition, and review progress from a single dashboard.

## Features

- Landing page with a clear product overview and call to action.
- Dashboard with quick actions, recent workouts, and summary stats.
- Workout library with muscle-group filters and workout logging.
- Nutrition tracking with daily calorie and macro summaries.
- Progress view with weight and workout volume charts.
- Profile page for editing personal details and fitness goals.
- Authentication screens for login and registration.
- Redux-powered app state for workouts, nutrition, and auth.
- Firebase-ready configuration for connecting backend services when needed.

## Tech Stack

- React 19
- Vite
- React Router
- Redux Toolkit
- Firebase
- Chart.js and React Chart.js 2
- Framer Motion
- Sass

## Project Structure

- src/pages contains the main screens.
- src/components contains reusable UI pieces.
- src/redux contains the state slices and store.
- src/services contains Firebase and storage helpers.
- src/data contains mock data used by the UI.
- src/styles contains global styles and page/component styling.

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

### Install

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Lint the Code

```bash
npm run lint
```

## Environment Variables

Firebase is optional, but the app can be connected to it by adding a .env file with these values:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

If these values are not provided, the app still runs with the local mock data and Redux state.

## Main Pages

- / Home
- /dashboard Fitness overview
- /workouts Workout library
- /nutrition Nutrition tracking
- /progress Progress charts and stats
- /profile Account and goal settings
- /login Sign in
- /register Create account

## About This Project

This project is a portfolio-ready fitness app designed to demonstrate:

- Clean React component architecture
- State management with Redux Toolkit
- Data visualization with charts
- Responsive page layout and reusable UI components

## License

Add your preferred license here before publishing the repository publicly.
