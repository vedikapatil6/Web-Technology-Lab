# Detailed Code Explanation — Q2

This document explains the architecture behind the Bootstrap and jQuery dynamic tabs.

## 1. UI Architecture (HTML & Bootstrap)
The page layout relies on Bootstrap 5's container and card utilities. The navigation itself is structured as a standard `ul` with `.nav` and `.nav-pills` classes. 
Instead of relying on Bootstrap's native JavaScript `data-bs-toggle` attributes, custom `data-target` attributes are attached to the anchor tags. This delegates the toggling responsibility entirely to custom jQuery logic, proving mastery over the library. 

## 2. Dynamic Toggling (jQuery)
The interactive logic is encapsulated within a `$(document).ready()` block.
- When a `.nav-link` is clicked, `e.preventDefault()` stops the page from jumping.
- The `.active` class is immediately stripped from all links and applied exclusively to the clicked element to update the UI button states.
- The active target pane is extracted using `$(this).data('target')`.
- To prevent jarring layout shifts, a `.fadeOut()` animation is applied to the currently visible `.tab-pane`. Once the fade-out completes, the `.promise().done()` callback is triggered, which then gracefully fires `.fadeIn()` on the new target tab.

## 3. Styling & Theming (CSS)
The custom `style.css` enforces the strict light-theme constraint. It relies exclusively on three colors:
- Backgrounds: Slate (`#f8fafc`) and White (`#ffffff`).
- Accents/Active States: Indigo (`#4f46e5`).
The `.project-box` utility utilizes a left border accent and a subtle hover transform effect to provide a premium feel without overwhelming the minimalist aesthetic.

As per constraints, no comments exist within the HTML or CSS source code.
