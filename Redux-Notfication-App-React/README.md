# React Redux Notification App

A simple React application that displays system notifications using Redux for state management.  
The UI follows a light theme and uses a minimal 2-3 color palette.

## Features

- Redux store setup for notifications.
- Action handling for:
  - Add notification
  - Remove notification
- Reducer logic to update notification state.
- Notification list rendered in the UI.
- Dismiss button to remove notifications from the list.

## Tech Stack

- React
- Redux Toolkit
- React Redux
- Vite
- TypeScript

## Project Structure

```text
src/
  App.tsx                       # Main UI for adding/showing/dismissing notifications
  main.tsx                      # React entry point + Redux Provider wiring
  style.css                     # Light theme styling (minimal colors)
  store/
    store.ts                    # Redux store configuration
    notificationSlice.ts        # Slice, actions, and reducer logic
CODE_EXPLANATION.md             # Detailed explanation of each code part
README.md                       # Setup, usage, and project details
```

## How To Run This Project

### Prerequisites

- Node.js (18+ recommended)
- npm (comes with Node.js)

### Installation

1. Open terminal in the project folder:
   - `d:\SEM-6\WT\LAB EXAM\31`
2. Install dependencies:
   - `npm install`

### Run in Development Mode

1. Start development server:
   - `npm run dev`
2. Open the local URL shown in terminal (usually `http://localhost:5173`).

### Build for Production

- Create production build:
  - `npm run build`

### Preview Production Build

- Preview the built project locally:
  - `npm run preview`

## Usage

1. Type a notification message in the input box.
2. Click **Add Notification**.
3. The new notification appears at the top of the list.
4. Click **Dismiss** on any notification to remove it.

## Redux Flow Overview

1. `App.tsx` dispatches `addNotification(message)` when the form is submitted.
2. `notificationSlice.ts` reducer inserts a new notification into state.
3. `App.tsx` reads the updated list using `useSelector`.
4. Clicking **Dismiss** dispatches `removeNotification(id)`.
5. Reducer removes that notification from the array.

## Notes

- IDs are created with `crypto.randomUUID()` for uniqueness.
- Notifications are inserted with `unshift`, so newest notifications appear first.
- The app intentionally keeps styling simple and light.
