# React Real-Time Digital Clock

A simple React application that shows a real-time digital clock in `HH:MM:SS` format.  
The clock updates every second using React Hooks and provides a button to start or stop the timer.

## Features

- Functional React component-based implementation
- Uses `useState()` to store:
  - current time
  - running/paused status
- Uses `useEffect()` with `setInterval()` to update every second
- Displays time in `HH:MM:SS` format
- Start/Stop control button
- Simple light-theme UI using only 3 main colors
- Runs on port `8093`

## Tech Stack

- React
- TypeScript
- Vite

## Project Structure

```text
clock-app/
  src/
    App.tsx            # Main digital clock component
    main.tsx           # React entry point
    style.css          # Light theme UI styles
  index.html           # Root HTML file
  vite.config.ts       # Vite config (port 8093)
  tsconfig.json        # TypeScript configuration
  package.json         # Scripts and dependencies
  CODE_EXPLANATION.md  # Detailed code walkthrough
```

## How To Run This Project

### 1) Open project folder

```bash
cd "d:\SEM-6\WT\LAB EXAM\29\clock-app"
```

### 2) Install dependencies

```bash
npm install
```

### 3) Start development server

```bash
npm run dev
```

The app will run at:

- [http://localhost:8093](http://localhost:8093)

### 4) Build for production

```bash
npm run build
```

### 5) Preview production build (also on port 8093)

```bash
npm run preview
```

## Implementation Notes

- The interval is created only when the clock is running.
- The cleanup function in `useEffect()` clears the interval to prevent memory leaks.
- The time display is formatted using `padStart(2, '0')`.
- UI intentionally remains minimal and clean with a light background and accent color.

## Task Mapping

1. **Functional React component** -> Implemented in `src/App.tsx`
2. **`useState()` for current time** -> `currentTime` state
3. **`useEffect()` to update every second** -> interval in effect hook
4. **Display `HH:MM:SS` format** -> `formatTime()` helper
5. **Start/Stop option** -> toggle button updates `isRunning` state
