# CV Portfolio Website - Detailed Documentation

This document explains the technical details, structure, and reasoning behind every component of the CV Portfolio website code.

## 1. Project Structure
The project consists of three main files:
- `index.html`: The structural markup of the website.
- `style.css`: The visual styling, layout, animations, and "glassmorphism" effects.
- `script.js`: The interactivity, specifically the smooth scrolling behavior.

---

## 2. HTML (`index.html`) Details

The HTML file uses **HTML5** semantic tags to logically structure the content and relies heavily on **Bootstrap 5** utility classes for responsive grids and spacing.

### Head Section `<head>`
- `<meta name="viewport" ...>`: Ensures the webpage scales correctly on mobile devices.
- `<link href="...bootstrap.min.css">`: Imports Bootstrap 5 for the grid system (`container`, `row`, `col-lg-6`, etc.) and basic typography.
- `<link rel="stylesheet" href="...font-awesome">`: Imports FontAwesome to display vector icons (e.g., `<i class="fab fa-github"></i>`).
- `<link href="...fonts.googleapis.com">`: Imports the "Outfit" font from Google Fonts for modern typography.

### Video Background Layer
- `<video autoplay muted loop playsinline id="bg-video">`: This tag creates the continuous moving background.
  - `autoplay`: Starts the video automatically.
  - `muted`: Required by modern browsers to allow video autoplay without user interaction.
  - `loop`: Ensures the video repeats infinitely.
  - `playsinline`: Prevents iPhones from opening the video in full-screen mode automatically.
- `<source src="bg2.mp4" type="video/mp4">`: Points to your local video file.
- `<div class="video-overlay"></div>`: An empty `div` placed directly over the video. We apply a semi-transparent dark CSS gradient to this div so that the bright text on top remains highly readable regardless of the video's colors.

### Semantic Layout Tags
- `<section id="...">`: Used to logically separate major parts of the CV (Home, Education, Experience, Projects). Each section acts as a full-width block that you can scroll down to.
- `div class="container"`: A Bootstrap class that automatically centers the content and restricts the maximum width so it looks good on wide screens.
- `div class="row g-5"` and `div class="col-lg-6"`: The Bootstrap Grid system. The screen is divided into 12 columns. `col-lg-6` means "take up 6 columns (50% of the screen) on large devices". On mobile devices, it automatically stacks vertically.

### Specific Elements
- `<img>`: Used for your profile picture (`profile.jpg`). The classes `img-fluid rounded-circle` make it responsive and perfectly round.
- `<a>`: Anchor tags used for links (Email, LinkedIn). The `href="#education"` on the bouncy arrow is an internal anchor link that tells the browser to scroll down to the element with `id="education"`.
- `<ul>` and `<li>`: Used in the "Soft Skills" section to create an unstyled list of your abilities.
- `<span>` (Badges): Used for the Technical Skills (e.g., Python, C++). The `badge` class creates a neat pill-shaped box around the text.

---

## 3. CSS (`style.css`) Details

The stylesheet heavily utilizes modern CSS features like CSS Variables, Grid/Flexbox, and `backdrop-filter`.

### CSS Variables (`:root`)
- Defined at the top (e.g., `--color-purple: #9d4edd;`). We use variables so that if you ever want to change your theme color from purple to green, you only have to change it in one place.
- `--glass-bg`, `--glass-border`: Stores the specific RGBA colors used to create the frosted glass effect.

### Z-Index Stacking Context (Crucial for Video Background)
To make sure the video plays *behind* the text but *in front* of the default browser background, we use the `z-index` property (which dictates the 3D stacking order):
- `#bg-video { z-index: 0; }`: The video sits on the base layer.
- `.video-overlay { z-index: 1; }`: The dark tint sits directly on top of the video.
- `section { z-index: 2; position: relative; }`: All your text and cards float on top of the overlay.

### Glassmorphism Design (`.glass-card`)
- `background: rgba(20, 20, 25, 0.45);`: Gives the card a semi-transparent dark background.
- `backdrop-filter: blur(16px);`: This is the magic CSS property. It blurs whatever is behind the card (the playing video), creating the premium "frosted glass" look.
- `box-shadow`: Adds a subtle glowing shadow around the cards to separate them from the background.
- `transition`: Ensures that when you hover over a card, changes (like the card floating up) happen smoothly over 0.3 seconds instead of instantly snapping.

### Animations (`@keyframes`)
- `@keyframes float`: Applied to your profile image container. It smoothly translates the image up and down along the Y-axis (`translateY`) to make it look like it's floating in space.
- `@keyframes bounce`: Applied to the chevron arrow to draw the user's eye and indicate that they should scroll down.

### Scrolling Fix
- `min-height: 100vh`: Applied to the `body` and `html`. This ensures the page is at least as tall as the viewport, allowing natural vertical scrolling to reach all sections.

---

## 4. JavaScript (`script.js`) Details

The JavaScript uses **jQuery** (a lightweight JS library) to handle interactions.

### Smooth Scrolling Logic
```javascript
$("a.scroll-down").on('click', function(event) { ... })
```
- **Why it's used**: By default, clicking a link like `<a href="#projects">` instantly teleports the user down the page. This feels jarring and breaks the premium feel of the portfolio.
- **How it works**:
  1. `event.preventDefault()`: Stops the default "instant teleportation" behavior.
  2. `$(hash).offset().top`: Calculates exactly how many pixels down the page the target section is.
  3. `$('html, body').animate({ scrollTop: ... }, 800)`: Instructs the browser to smoothly animate the scroll bar down to that pixel position over exactly 800 milliseconds.
