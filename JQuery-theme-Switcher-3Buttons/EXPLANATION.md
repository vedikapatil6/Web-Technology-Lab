# Detailed Code Explanation

## 1) Goal

The goal is to use **three buttons** so that each button applies a **separate, full-page style** to all controls in one place.

Instead of styling each control manually every time, the code uses CSS variables and jQuery to switch values globally.

---

## 2) HTML Structure (`index.html`)

Main parts:

1. **Header area**
   - Title and subtitle.
2. **Theme buttons**
   - Three buttons with `data-theme` values:
     - `default`
     - `dark`
     - `green`
3. **Form controls**
   - Text input, email input, date input, select, textarea
   - Checkbox and radio buttons
   - Submit and reset buttons
4. **Current theme panel**
   - Displays which theme is active.

Why `data-theme`?
- It gives each button a theme key so jQuery can read and apply the matching style set.

---

## 3) CSS Design

### 3.1 Global Variables

At the top, variables are defined in `:root`:

- `--bg`, `--surface`, `--text`
- `--muted`, `--border`
- `--accent`, `--accent-text`
- `--focus`, `--input-bg`, `--shadow`

All visual elements use these variables, not fixed colors.

### 3.2 Common Styling for All Controls

Controls like `input`, `select`, `textarea`, `button`, and container blocks use:

- same border color variable
- same text variable
- same background variable
- same accent variable for focus/active states

This is what makes style switching consistent across the whole page.

---

## 4) jQuery Logic

The JavaScript runs inside:

```javascript
$(document).ready(function () {
  // code
});
```

This ensures all elements are loaded before attaching events.

### 4.1 `themes` Object

There is one object named `themes` with 3 keys:

- `default`
- `dark`
- `green`

Each key contains:

- display name
- colors for background/surface/text/borders/accent
- focus ring color
- panel shadow

### 4.2 `applyTheme(themeKey)` Function

This function:

1. Finds selected theme data from `themes`.
2. Updates CSS variables on `<body>` using jQuery `.css({...})`.
3. Removes active class from all theme buttons.
4. Adds active class to selected theme button.
5. Updates the text in `#theme-name`.

Because all page styles rely on variables, one function call updates everything together.

### 4.3 Click Event

```javascript
$(".theme-btn").on("click", function () {
  const selectedTheme = $(this).data("theme");
  applyTheme(selectedTheme);
});
```

When a button is clicked:
- jQuery reads its `data-theme`
- sends it to `applyTheme`
- full style changes immediately

---

## 5) Why This Approach Is Accurate and Simple

- **Simple UI**: Clean form with minimal layout.
- **Accurate behavior**: Every button applies a distinct and complete theme.
- **Reusable pattern**: Add more themes by adding one more object entry and button.
- **Maintainable**: No need to edit every control individually.

---

## 6) How to Extend

You can extend this project by:

1. Adding a 4th theme (e.g., purple).
2. Saving selected theme in `localStorage`.
3. Loading last selected theme on page refresh.

This keeps the same structure and requires very little extra code.
