# Code Explanation

## `src/App.jsx`
This file contains the main React component responsible for the application logic and UI structure.

- **State Management (`useState`)**: 
  We import and utilize the `useState` hook to manage the `theme` state. Instead of simply initializing it with `'light'`, we pass a function that checks `localStorage` for an existing `'app-theme'` item. If one is found, it uses that value; otherwise, it defaults to `'light'`. This approach ensures that the theme selection persists not only during component re-renders but also across page reloads.

- **Side Effects (`useEffect`)**: 
  We use the `useEffect` hook to perform actions whenever the `theme` state changes. The dependency array `[theme]` ensures this effect runs exactly when the theme is toggled. Inside the effect, we save the new theme value to `localStorage`. Additionally, we dynamically apply the current theme string (`'light'` or `'dark'`) as a class name on the root `<html>` element (`document.documentElement.className`). This allows our global CSS to react to the theme change.

- **Theme Toggling Logic (`toggleTheme`)**: 
  The `toggleTheme` function updates the state. It uses the functional form of the state updater (`prevTheme => ...`) to safely toggle between `'light'` and `'dark'` based on the previous state.

- **UI Rendering**: 
  The component returns JSX that displays a heading dynamically showing the current mode, a paragraph stating the current theme, and a button. The button's `onClick` handler is bound to the `toggleTheme` function, and its text also changes dynamically based on the current state.

## `src/index.css` & `src/App.css`
These files contain the styles that drive the dynamic theme changing.

- **CSS Variables**: 
  In `index.css`, we define a strict 3-color palette for each theme using CSS variables (`--bg-color`, `--text-color`, `--btn-bg`) scoped to the `:root`. 
  - *Light Theme Colors*: Background (`#f4f4f9`), Text (`#222222`), Button Background (`#dddddd`).
  - *Dark Theme Colors*: Background (`#121212`), Text (`#f4f4f9`), Button Background (`#333333`).

- **Dynamic Theming**: 
  We define `.light` and `.dark` classes on the `html` selector. These classes assign the respective theme's color variables to a set of generic variables (`--bg-color`, `--text-color`, `--btn-bg`). Because `App.jsx` toggles the class on the `<html>` element, the entire application's color scheme updates instantly.

- **Smooth Transitions**: 
  We apply a `transition` property to the `background-color` and `color` rules on the `body` and `.content` elements. This creates a smooth, animated fade effect when switching between themes, providing a polished and "simple mid UI" feel.
