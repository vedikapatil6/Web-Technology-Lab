# CV Webpage Code Documentation (Bootstrap + jQuery)

This document explains the complete code inside this folder:

- `index.html`
- `styles.css`
- `script.js`

It also explains the HTML tags/attributes used, the custom CSS selectors, and every JavaScript handler/function (and why they exist).

---

## 1) Project Overview

The page is a responsive CV layout built with:

1. **Bootstrap 5** (grid, cards, accordion, buttons, toast, spacing utilities)
2. **Bootstrap Icons** (small icons next to section titles)
3. **jQuery** (small interactions only: smooth scrolling and copy-to-clipboard)
4. **HTML5 video** (background video with a dark overlay for readability)
5. **Custom CSS** (glass effect, spacing, tag pills, and consistent colors)

---

## 2) `index.html` (Structure + Tags + Bootstrap Attributes)

### 2.1 Document Head (Required Setup)

The following tags are used:

- `<!doctype html>`  
  Declares HTML5 document type.

- `<html lang="en">`  
  Sets the language for accessibility and search engines.

- `<head>` ... `</head>`  
  Contains metadata, CSS links, and the page title.

- `<meta charset="utf-8" />`  
  Ensures correct character encoding.

- `<meta name="viewport" content="width=device-width, initial-scale=1" />`  
  Enables correct responsive scaling on mobile devices.

- `<title>Vaibhav Pujari | CV</title>`  
  Page title shown in browser tabs.

- `<link ... rel="stylesheet" />` for external stylesheets:
  - Bootstrap CSS:
    `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css`
  - Bootstrap Icons CSS:
    `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css`
  - Local stylesheet:
    `<link href="./styles.css" rel="stylesheet" />`

Why this structure: Bootstrap must be loaded first so Bootstrap classes render correctly; `styles.css` comes after to override/extend styling.

---

### 2.2 Body: Background Video + Page Content

The following key tags are used:

- `<body>`  
  Contains all visible UI.

- Video background wrapper:
  ```html
  <div class="video-bg" aria-hidden="true">
    <video class="video-bg__video" ...>
      <source src="..." type="video/mp4" />
    </video>
    <div class="video-bg__overlay"></div>
  </div>
  ```

Why these tags:

1. `div.video-bg`
   - Holds the fixed-position background video and overlay.
   - `aria-hidden="true"` hides it from screen readers (video is decorative).
2. `video.video-bg__video`
   - The actual background media.
   - Attributes:
     - `autoplay`: start playing immediately
     - `muted`: required for autoplay to work in most browsers
     - `loop`: continuous playback
     - `playsinline`: allow playback inside the page on mobile (not only fullscreen)
     - `preload="auto"`: hint to preload for smoother playback
     - `poster=""`: no poster image (you can add one later)
3. `source`
   - Points to the MP4 file. `type="video/mp4"` helps the browser select the right decoder.
4. `div.video-bg__overlay`
   - Adds a dark gradient overlay so the text remains readable.

---

### 2.3 Main Layout Container

Key tags:

- `<main class="cv-wrap">`  
  Semantic wrapper for the page content.

- `<div class="container py-4 py-lg-5">`  
  Bootstrap container for consistent horizontal padding.
  - `py-4`: vertical padding
  - `py-lg-5`: larger padding on large screens

Why: `container` + `row/col` gives responsive multi-column behavior.

---

## 3) Top Bar (Navigation + Name)

Key tags:

- `<div class="d-flex ... mb-4">`
  Uses Bootstrap utility classes:
  - `d-flex`: flex layout
  - `flex-wrap`: wrap on small screens
  - `align-items-center`: vertical centering
  - `justify-content-between`: spacing between left content and nav
  - `gap-3`: spacing between flex items
  - `mb-4`: bottom margin

- `<nav class="cv-nav ...">`  
  Semantic navigation wrapper.

- `<a class="cv-nav__link" href="#contact">Contact</a>` (and others)
  - `href="#contact"` jumps to a section with `id="contact"`.
  - Smooth scroll is implemented in `script.js`.

---

## 4) Multi-Column Sections (Cards)

This page uses Bootstrap’s grid repeatedly.

### 4.1 Bootstrap Grid Tags/Classes Used

- `<section class="row g-4 mb-4">`
  - `row`: creates a grid row
  - `g-4`: gap (gutters) between columns
  - `mb-4`: margin bottom

- `<div class="col-12 col-lg-5">` / `<div class="col-12 col-lg-7">`
  - `col-12`: on small screens take full width
  - `col-lg-5` or `col-lg-7`: on large screens split into 5/7 columns

This is the core “multiple column layout” requirement.

---

## 5) Contact Card (Left Column)

Key tags:

- `<div class="card cv-card cv-card--glass h-100">`
  - `card`: Bootstrap card component
  - `cv-card--glass`: custom glass effect styling
  - `h-100`: make card full height inside its column

- `<div class="card-body">`
  Standard Bootstrap card interior spacing.

- Section title:
  `<h2 class="cv-section-title" id="contact"> ... </h2>`
  - `id="contact"` is used by navigation anchors.
  - `<i class="bi bi-telephone"></i>` uses Bootstrap Icons.

- Contact items:
  - `<div class="contact-grid">` (CSS grid container)
  - `<div class="contact-item">` (single grid row grouping)
  - `<span class="contact-label">...</span>`
  - `<div class="contact-value">...</div>`

Email copy behavior:

The email uses:

- `<a ... href="mailto:...">`  
  This opens the email client on click.

- Copy button:
  ```html
  <button
    type="button"
    class="btn btn-sm btn-outline-light copy-email"
    data-email="itsvaibhavpujari@gmail.com"
    aria-label="Copy email"
  >
    <i class="bi bi-clipboard"></i> Copy
  </button>
  ```

Why these attributes:

- `type="button"` prevents form-submit behavior (there is no form, but it is still correct).
- `class="copy-email"` is the selector used in `script.js`.
- `data-email="..."` stores the email value without hardcoding it in JS.
- `aria-label` improves accessibility for the icon+button.

Links:

- `<a ... target="_blank" rel="noreferrer">`
  - `target="_blank"` opens in a new tab.
  - `rel="noreferrer"` improves security/privacy when opening new tabs.

---

## 6) Education Card (Right Column of Header Grid)

Key tags:

- `<h2 class="cv-section-title" id="education">`
  Used by nav link `href="#education"`.

- `<div class="resume-list">` and repeated `<div class="resume-item">`
  Organizes education entries consistently.

- `<div class="divider"></div>`
  Custom horizontal separator line (CSS class `divider`).

- `<div class="resume-summary"> ... </div>`
  Short summary text.

Note: Only some classes have CSS rules (e.g., `divider`, `resume-item`, `resume-title`, `resume-meta`, `resume-desc`). Extra wrappers like `resume-summary` rely on general coloring/spacing from Bootstrap and the overall dark theme.

---

## 7) Skills Section (Two Cards = Two Columns on Large Screens)

This section:

- `<section class="row g-4 mb-4" id="skills">`
  - `id="skills"` is navigation target.

Uses:

- `<div class="col-12 col-lg-6">` for each card
  meaning: full width on small screens, two columns on large.

Skills use “tag pills”:

- `<div class="tag-cloud">`
  - flex wrap container

- `<span class="tag">C</span>` etc.
  - pill styling from `styles.css`

Soft skills use:

- `<span class="tag tag--soft">Public Speaking</span>`
  - `tag--soft` changes background/border to a blue-tinted variant.

Roles & Responsibilities list:

- `<h3 class="cv-subsection-title">Roles & Responsibilities</h3>`
  - styled by `cv-subsection-title`

- Repeated `resume-item` blocks, with:
  - `.resume-title`
  - `.resume-meta`
  - `.resume-desc`

---

## 8) Projects Section (Bootstrap Accordion)

Key tags:

- `<section class="mb-4" id="projects">`
  - navigation target `href="#projects"`.

Accordion wrapper:

- `<div class="accordion" id="projectsAccordion">`
  Bootstrap accordion container.

Accordion item structure:

Each project uses:

1. Accordion item:
   - `<div class="accordion-item cv-accordion">`
     - `accordion-item` (Bootstrap styling)
     - `cv-accordion` (custom dark theme overrides in CSS)

2. Header:
   - `<h3 class="accordion-header" id="heading1">`

3. Button controlling collapse:
   ```html
   <button
     class="accordion-button"
     type="button"
     data-bs-toggle="collapse"
     data-bs-target="#collapse1"
     aria-expanded="true"
     aria-controls="collapse1"
   >
     Project Title
   </button>
   ```

Why these attributes:

- `data-bs-toggle="collapse"`
  tells Bootstrap this button toggles a collapse panel.
- `data-bs-target="#collapse1"`
  references the panel id to open/close.
- `aria-expanded`
  indicates whether panel is open (true for the first one, false for the others).
- `aria-controls`
  associates the button with the collapsible panel for accessibility.

4. Collapsible body:
   - `<div id="collapse1" class="accordion-collapse collapse show" ...>`
     - `collapse`: Bootstrap collapse component
     - `show`: open by default (for the first accordion item only)
     - `data-bs-parent="#projectsAccordion"`
       ensures only one accordion item stays open at a time.
     - `aria-labelledby="heading1"`
       accessibility link back to header.

Inside the accordion body:

- `<div class="row g-3">`
  - `col-12 col-md-7` and `col-12 col-md-5`
  This creates multiple columns inside each project entry when the screen is >= `md`.

- `.kv` block:
  Key-value “mini table”:
  - `.kv-row`
  - `.kv-k` (label)
  - `.kv-v` (value)

---

## 9) Ongoing Projects + Quick Notes

Two-column layout:

- `<section class="mb-5">`
- `<div class="row g-4">`
- `<div class="col-12 col-lg-7">` for the main ongoing card
- `<div class="col-12 col-lg-5">` for Quick Notes card

Each uses Bootstrap `card`, `card-body`, and the glass class `cv-card--glass`.

Quick Notes includes two action buttons:

- `<a class="btn btn-light cv-btn" href="mailto:...">`
- `<a class="btn btn-outline-light cv-btn" href="..." target="_blank" rel="noreferrer">`

`cv-btn` only adds extra padding/radius (see CSS).

---

## 10) Footer + Toast

Footer tag:

- `<footer class="cv-footer text-white-50 small pb-2">`
  - `text-white-50` dims color
  - `small` uses Bootstrap small text
  - `pb-2` bottom padding

Dynamic year:

- `<span id="year"></span>`
  Updated by JavaScript.

Toast structure:

The “copy email” toast uses:

- `<div class="toast-container position-fixed bottom-0 end-0 p-3">`
  Bootstrap utility classes:
  - fixed positioning, bottom-right corner, padding

- `<div id="copyToast" class="toast text-bg-dark border-0" role="status" aria-live="polite" aria-atomic="true">`
  - `id="copyToast"` is used by JS to create a toast instance
  - `role="status"` + `aria-live="polite"`: screen reader announcements
  - `aria-atomic="true"`: treat updates as atomic for assistive tech

Toast content:

- `<div class="toast-body">Email copied to clipboard.</div>`

---

## 11) Script Loading (Why scripts are at the end)

Order in `index.html`:

1. Bootstrap JS bundle
   ```html
   <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
   ```
   Needed because toast/accordion rely on Bootstrap JS.

2. jQuery
   ```html
   <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
   ```
   Needed because `script.js` uses `$()` and jQuery event handlers.

3. Local script
   ```html
   <script src="./script.js"></script>
   ```

Why at the end:

The DOM is already loaded when `script.js` runs, so selectors like `#year` and `.copy-email` work reliably.

---

## 12) Summary of Custom IDs/Classes Used in HTML

IDs:

- `year`: footer year
- `contact`, `education`, `skills`, `projects`: section anchors for navigation
- `projectsAccordion`: parent id for accordion behavior
- `heading1`, `heading2`, `heading3`, `collapse1`, `collapse2`, `collapse3`: accordion accessibility/control
- `copyToast`: toast element for copy feedback

Custom classes (handled by `styles.css` or `script.js`):

- `video-bg`, `video-bg__video`, `video-bg__overlay`
- `cv-wrap`
- `cv-card`, `cv-card--glass`
- `cv-title`, `cv-badge`, `cv-nav__link`, `cv-section-title`, `cv-subtitle`, `cv-subsection-title`
- `divider`, `contact-grid`, `contact-item`, `contact-label`, `contact-value`, `contact-link`
- `cv-link-pill`
- `resume-list`, `resume-item`, `resume-title`, `resume-meta`, `resume-desc`, `resume-summary`
- `tag-cloud`, `tag`, `tag--soft`
- `cv-accordion`
- `kv`, `kv-row`, `kv-k`, `kv-v`
- `cv-btn`, `cv-footer`

And the interaction selector:

- `.copy-email` (button class used by JS)

---

## 3) `styles.css` (Custom Styling: Every Selector + Why)

This file adds the visual style on top of Bootstrap.

### 3.1 Global Styles

- `html, body { height: 100%; }`
  Ensures full height layout so the video can cover the whole screen.

- `body { ... background: #060b18; color: #eaf2ff; }`
  Establishes the overall dark theme color palette.

---

### 3.2 Video Background Styling

- `.video-bg`
  - `position: fixed; inset: 0; z-index: -2; overflow: hidden;`
  Fixes the background video behind the content.

- `.video-bg__video`
  - `object-fit: cover;` so video fills the screen without distortion
  - `filter: ...` reduces brightness and increases contrast for readability.

- `.video-bg__overlay`
  - `radial-gradient(...)` + `linear-gradient(...)`
  Adds a dark “shade” on top of the video to keep text visible.

---

### 3.3 CV Layout Styling

- `.cv-wrap { padding-top: 1rem; }`
  Small top spacing under the fixed background.

- `.cv-card--glass`
  Creates the “glass” effect using semi-transparent background + blur:
  - `background: rgba(...) !important;`
  - `border: rgba(...)`
  - `backdrop-filter: blur(10px)`

---

### 3.4 Titles + Navigation Pills

- `.cv-title { letter-spacing: 0.2px; }`
  Slight spacing for a cleaner look.

- `.cv-badge`
  Rounded square badge behind the person icon.

- `.cv-nav__link`
  Nav pill button look:
  - border + translucent background
  - hover state `:hover` changes border and adds glow via `box-shadow`.

- `.cv-section-title`
  Flex layout for title + icon:
  - `display: flex; align-items: center; gap: ...`

- `.cv-subtitle`, `.cv-subsection-title`
  Dim and size adjustment for hierarchy.

---

### 3.5 Separators and Lists

- `.divider`
  1px horizontal line with opacity.

- `.contact-grid`
  Uses CSS grid for contact blocks.

- `.contact-label`, `.contact-value`, `.contact-link`
  Control label color and spacing.

- `.cv-link-pill`
  Pill styling for GitHub/LeetCode/LinkedIn buttons.

- `.resume-list`
  Grid layout for repeated resume entries.

- `.resume-item`
  Card-like row:
  border, radius, background transparency.

- `.resume-title`, `.resume-meta`, `.resume-desc`
  Weight and color hierarchy for each resume block.

---

### 3.6 Tags

- `.tag-cloud`
  Flex wrap container.

- `.tag`
  Common pill style.

- `.tag--soft`
  Soft-tech variant using blue-tinted background/border.

---

### 3.7 Accordion Overrides (Dark Theme Readability)

- `.cv-accordion .accordion-button`
  Background + text color for buttons.

- `.cv-accordion .accordion-button:not(.collapsed)`
  Special styling when open: blue-tinted background.

- `.cv-accordion .accordion-item`
  Borders + background for each accordion card.

- `.cv-accordion .accordion-body`
  Body text color opacity.

Additionally:

- `.accordion { --bs-accordion-bg: ... }`
  Sets Bootstrap’s accordion background variable for consistency.

- `.accordion-item`, `.accordion-button`
  General overrides to ensure consistent color even without `.cv-accordion`.

---

### 3.8 Key-Value Blocks in Projects

- `.kv`
  Border + padding around key/value info.

- `.kv-row`
  Flex row that spaces label left and value right.

- `.kv-row:last-child { margin-bottom: 0; }`
  Removes extra spacing after last row.

- `.kv-k`, `.kv-v`
  Label and value color/weight, with `.kv-v` right-aligned.

---

### 3.9 Buttons and Footer

- `.cv-btn`
  Extra padding + radius used for the “Contact Me” and “View GitHub” buttons.

- `.cv-footer`
  Centers footer and adds a tiny margin top.

---

### 3.10 Focus Accessibility

- `:focus-visible`
  Adds an outline when keyboard focus is visible, improving accessibility and usability.

---

## 4) `script.js` (Every Function / Handler + Why)

This file uses jQuery to attach handlers after the DOM is ready.

### 4.1 `$(document).ready(function () { ... })`

Full structure:

- `$(document).ready(function () { ... });`

Why:

It guarantees the HTML elements exist before code runs (so `#year`, `#copyToast`, `.copy-email` can be found safely).

Inside this block:

---

### 4.2 Footer Year Update

Code:

```js
$("#year").text(new Date().getFullYear());
```

Why:

So the footer always shows the current year automatically.

---

### 4.3 Toast Initialization

Code:

```js
const toastEl = document.getElementById("copyToast");
let toastInstance = null;
if (toastEl) {
  toastInstance = new bootstrap.Toast(toastEl, { delay: 1800 });
}
```

Why:

- `document.getElementById("copyToast")` finds the toast element.
- `toastInstance` is created only if the element exists (safe guard).
- `new bootstrap.Toast(...)` uses Bootstrap’s toast API.
- `{ delay: 1800 }` auto-hides the toast after 1.8 seconds.

Dependency:

This requires Bootstrap’s JS bundle loaded in `index.html` (it is loaded before `script.js`).

---

### 4.4 Smooth Scrolling for Anchor Links

Code:

```js
$("a[href^='#']").on("click", function (e) {
  const targetId = $(this).attr("href");
  if (!targetId || targetId === "#") return;

  const $target = $(targetId);
  if ($target.length === 0) return;

  e.preventDefault();
  const top = $target.offset().top - 18;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
});
```

Why each part:

- `$("a[href^='#'])"` selects all anchor tags whose `href` starts with `#`.
  These are internal navigation links like `#contact`.
- `.on("click", ...)` attaches the click event.
- `e.preventDefault()` stops the browser from jumping instantly.
- `$target.offset().top` gives the target element’s vertical position.
- `- 18` shifts the scroll slightly so the section heading isn’t too tight at the top.
- `behavior: "smooth"` makes movement animated.

---

### 4.5 Copy Email Button Handler

Code:

```js
$(".copy-email").on("click", async function () {
  const email = $(this).data("email");
  try {
    await navigator.clipboard.writeText(email);
    if (toastInstance) toastInstance.show();
  } catch (e) {
    window.location.href = "mailto:" + email;
  }
});
```

Why:

1. `$(".copy-email")` selects the button with class `copy-email`.
2. `$(this).data("email")` reads the `data-email="..."` attribute from HTML.
3. `navigator.clipboard.writeText(email)` attempts to copy to clipboard.
4. On success: `toastInstance.show()` shows feedback.
5. On failure:
   - Some browsers block clipboard operations unless allowed by the user.
   - The fallback opens `mailto:` so the user can still contact you.

---

## 5) What You Can Easily Change (Optional)

To customize the page:

- Replace background video:
  In `index.html`, change:
  ```html
  <source src="https://www.w3schools.com/howto/rain.mp4" type="video/mp4" />
  ```

- Change contact email:
  Update both:
  - the `mailto:` link
  - the `data-email` attribute on the copy button

- Add your image:
  Currently the page does not display a profile image (it uses an icon badge).

---

