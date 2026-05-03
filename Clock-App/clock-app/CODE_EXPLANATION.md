# Detailed Code Explanation

This document explains how the React digital clock works, file by file and function by function.

## 1) `src/main.tsx`

### Purpose

This is the React entry point. It mounts the root React component into the DOM.

### Key responsibilities

- Imports React and ReactDOM.
- Imports the root component (`App`).
- Imports global styles (`style.css`).
- Renders `<App />` inside `React.StrictMode`.

### Why it matters

Without this file, React components would not be attached to the `index.html` page.

---

## 2) `src/App.tsx`

This file contains the complete clock logic and UI.

### A) `formatTime(date: Date): string`

#### What it does

Converts a JavaScript `Date` object into a `HH:MM:SS` string.

#### How it works

- Reads hours, minutes, and seconds from `date`.
- Uses `String(value).padStart(2, '0')` to always keep two digits.
- Combines values as `hours:minutes:seconds`.

#### Example

- `9:5:3` becomes `09:05:03`.

---

### B) Component state

The component uses two state values:

1. `currentTime` (`Date`)
   - Initialized with `new Date()`.
   - Stores the latest time shown on screen.

2. `isRunning` (`boolean`)
   - Initialized as `true`.
   - Controls whether the clock should actively update.

---

### C) `useEffect()` interval logic

#### Behavior

- If `isRunning` is `false`, the effect exits early and no interval is created.
- If `isRunning` is `true`, it creates a `setInterval()` that runs every `1000ms`.
- Every tick updates `currentTime` with a new `Date()`.

#### Cleanup

- The effect returns a cleanup function that calls `clearInterval(timerId)`.
- This prevents multiple intervals from stacking and avoids memory leaks.

#### Dependency

- Dependency array: `[isRunning]`
- Effect re-runs when running state changes.

---

### D) Start/Stop button logic (`toggleClock`)

#### What happens on click

- Toggles `isRunning` between `true` and `false`.
- If the previous state was paused, it also refreshes `currentTime` immediately so users see fresh time when restarting.

---

### E) JSX UI structure

The component renders:

- A heading: `Digital Clock`
- Time text in large font
- Status message (`Clock is running` or `Clock is paused`)
- A button (`Stop Clock` or `Start Clock`)

This keeps the UI simple and focused on the required behavior.

---

## 3) `src/style.css`

### Design goals

- Simple light theme
- Minimal and clean layout
- Only 2-3 main colors

### Color usage

- Background: soft light gray (`--bg`)
- Text: dark neutral (`--text`)
- Accent/buttons/time: blue (`--accent`)

### Layout decisions

- Full-page centered card using CSS Grid (`place-items: center`).
- Card has clean border, rounded corners, and spacing.
- Large monospace-like time display feel through spacing and weight.

---

## 4) `vite.config.ts`

### Why this file exists

Vite defaults to port `5173`; requirement asks for port `8093`.

### Configured options

- `server.port = 8093`
- `server.strictPort = true`
- `preview.port = 8093`
- `preview.strictPort = true`
- React plugin enabled via `@vitejs/plugin-react`

`strictPort: true` ensures Vite does not silently switch to another port.

---

## 5) Hook Flow Summary

1. Component mounts with current system time.
2. Since `isRunning` is initially `true`, interval starts.
3. Every second, `currentTime` updates.
4. React re-renders and new `HH:MM:SS` appears.
5. User clicks **Stop Clock**:
   - `isRunning` becomes `false`
   - effect cleanup clears interval
6. User clicks **Start Clock**:
   - `isRunning` becomes `true`
   - interval starts again

---

## 6) Why this implementation is correct for the assignment

- Functional component: yes
- Uses `useState()`: yes (`currentTime`, `isRunning`)
- Uses `useEffect()` every second: yes (`setInterval` + cleanup)
- Shows `HH:MM:SS`: yes (`formatTime`)
- Has Start/Stop feature: yes (toggle button)
- Simple light UI using limited colors: yes
- Detailed docs: yes (`README.md` + this file)
