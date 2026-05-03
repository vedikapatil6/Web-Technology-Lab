# Detailed Code Explanation

This document explains how the notification app works file by file, including Redux state flow and UI behavior.

## 1) `src/store/notificationSlice.ts`

This file defines notification state, actions, and reducer logic using Redux Toolkit `createSlice`.

### Interfaces

- `Notification`
  - `id: string`
  - `message: string`
- `NotificationState`
  - `items: Notification[]`

### Initial State

```ts
const initialState: NotificationState = {
  items: [],
}
```

The app starts with an empty notification list.

### Reducers (Actions + State Updates)

#### `addNotification`

- Payload type: `string` (notification message)
- Behavior:
  - Creates a new notification object:
    - `id` from `crypto.randomUUID()`
    - `message` from action payload
  - Uses `unshift` to place the latest notification at the top.

#### `removeNotification`

- Payload type: `string` (notification id)
- Behavior:
  - Filters existing array and removes item with matching id.

### Exports

- `addNotification`, `removeNotification` actions.
- Slice reducer as default export.

---

## 2) `src/store/store.ts`

This file configures the Redux store.

```ts
export const store = configureStore({
  reducer: {
    notifications: notificationReducer,
  },
})
```

### Purpose

- Registers `notifications` slice reducer under `state.notifications`.
- Creates global store used by the full app.

### Typed Helpers

- `RootState` = return type of `store.getState()`.
- `AppDispatch` = type of `store.dispatch`.

These types keep selectors and dispatch usage safe in TypeScript.

---

## 3) `src/main.tsx`

This is the app entry point where React and Redux are connected.

### Key Responsibilities

1. Create React root using `ReactDOM.createRoot(...)`.
2. Wrap app in `<Provider store={store}>`.
3. Render `<App />`.

### Why Provider Is Needed

Without `Provider`, components cannot access Redux through hooks like:
- `useDispatch()`
- `useSelector()`

---

## 4) `src/App.tsx`

This component contains the complete UI and user interactions.

### Local UI State

```ts
const [message, setMessage] = useState('')
```

- Holds current input text.
- This is temporary form state, so local component state is appropriate.

### Accessing Redux

- `useDispatch()` to send actions.
- `useSelector((state: RootState) => state.notifications.items)` to read notifications list.

### Add Notification Flow

When form is submitted:

1. `event.preventDefault()` avoids page reload.
2. Trim input to avoid blank entries.
3. If message is valid:
   - dispatch `addNotification(trimmedMessage)`
   - clear input field.

### Remove Notification Flow

Each notification card has a **Dismiss** button.

On click:
- dispatch `removeNotification(notification.id)`.

### Render Logic

- If no notifications:
  - Show "No active notifications."
- Otherwise:
  - Map through notifications and render cards.

---

## 5) `src/style.css`

This file controls the visual design.

### Theme Requirements Implementation

- Light background (`--bg`)
- Primary accent (`--primary`)
- Main text color (`--text`)

Only a small set of colors is used to keep the interface simple and clean.

### Main UI Sections Styled

- Centered app container
- Panel/card layout
- Form controls (input + add button)
- Notification cards
- Dismiss button

---

## End-to-End Data Flow (Redux Cycle)

1. User types message and submits form.
2. `App.tsx` dispatches `addNotification`.
3. `notificationSlice` reducer updates `state.notifications.items`.
4. `useSelector` receives new state and component re-renders.
5. User clicks dismiss.
6. `removeNotification` action updates store.
7. UI re-renders with removed item.

---

## Why This Architecture Works Well

- **Centralized state**: notifications are managed in one predictable store.
- **Simple actions**: add/remove actions map directly to user intent.
- **Readable structure**: store logic is separated from UI.
- **Scalable**: easy to add notification types, timestamps, auto-dismiss, or persistence later.
