# Detailed Code Explanation

This document explains the implementation of the responsive canvas drawing app in detail.

## 1) `index.html` - Structure of the UI

The HTML file contains three main parts:

1. **Header**
   - Title: `Canvas Shape Drawer`
   - Short instruction text for the user

2. **Controls Section**
   - Shape dropdown (`line` or `rectangle`)
   - Color picker input
   - Line width slider + live value text
   - Clear button

3. **Canvas Section**
   - `<canvas id="drawingCanvas">` where shapes are drawn
   - Status text to guide click steps (first point/second point)

`script.js` is loaded at the bottom so DOM elements are available before JavaScript runs.

---

## 2) `styles.css` - Responsive and Simple UI

The CSS is designed to keep the interface clean and responsive:

- Uses a centered container (`.app`) with max width.
- Uses CSS Grid in `.controls`:
  - `grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));`
  - This allows controls to wrap automatically on small screens.
- Canvas is set to:
  - `width: 100%` for responsiveness
  - `height: min(65vh, 520px)` so it scales with viewport but stays usable
- Uses soft colors, borders, and spacing for a simple UI.

---

## 3) `script.js` - Functional Logic

### 3.1 DOM References

The script first stores references to all required elements:

- Canvas and 2D context
- Shape selector
- Color input
- Line width range slider and value text
- Clear button
- Status text

This makes event handling and drawing operations easy and readable.

### 3.2 State Variables

Two key state variables are used:

- `drawnShapes`: array that stores each shape object
- `startPoint`: first clicked point (or `null` if waiting for first click)

Each shape in `drawnShapes` has:

- `type` (`line` or `rectangle`)
- `start` point `{x, y}`
- `end` point `{x, y}`
- `color`
- `lineWidth`

This structure allows redraw on resize without losing drawings.

### 3.3 Responsive Canvas Size

Function: `fitCanvasToContainer()`

- Reads canvas CSS display size using `getBoundingClientRect()`
- Updates internal canvas pixel size:
  - `canvas.width = rect.width`
  - `canvas.height = rect.height`
- Calls `redrawAllShapes()` to repaint saved shapes

Why needed:
- CSS controls visible size, but actual drawing buffer must be updated for accurate rendering.

### 3.4 Mouse Click to Canvas Point

Function: `getCanvasPoint(event)`

- Gets canvas rectangle
- Converts page mouse coordinates (`clientX`, `clientY`) into canvas local coordinates
- Returns `{x, y}`

This ensures click points map correctly to drawing space.

### 3.5 Shape Drawing Function

Function: `drawShape(shapeData)`

- Sets stroke color and line width from shape data
- If type is `line`:
  - `moveTo(start.x, start.y)`
  - `lineTo(end.x, end.y)`
  - `stroke()`
- Else if `rectangle`:
  - Calculates width and height:
    - `width = end.x - start.x`
    - `height = end.y - start.y`
  - Draws with `strokeRect(start.x, start.y, width, height)`

### 3.6 Redraw Function

Function: `redrawAllShapes()`

- Clears full canvas
- Loops through `drawnShapes`
- Draws each saved shape again

Used after resize and clear operations.

### 3.7 Click Event Logic (Two-Point Drawing)

Canvas click listener does:

1. Read clicked canvas point.
2. If no `startPoint`:
   - Save clicked point as `startPoint`.
   - Update status text: waiting for second point.
3. Else (second click):
   - Create a shape object with selected options.
   - Push shape into `drawnShapes`.
   - Draw immediately using `drawShape`.
   - Reset `startPoint = null`.
   - Update status text: shape drawn.

This directly satisfies the requirement of using mouse click events to draw shapes.

### 3.8 UI Events

- Line width `input` event:
  - Updates text like `2px`, `5px` live.

- Clear button `click` event:
  - Empties `drawnShapes`
  - Clears current unfinished start point
  - Redraws (blank canvas)
  - Updates status text

- Window `resize` event:
  - Calls `fitCanvasToContainer()` for responsive behavior.

### 3.9 Initialization

At the end:

- `fitCanvasToContainer()` is called once so canvas size matches layout on initial load.

---

## 4) Why This Design is Good for a Lab Exam

- **Simple UI**: minimal controls, easy to demonstrate quickly.
- **Meets requirements**:
  - Responsive HTML page
  - Uses `<canvas>`
  - Handles mouse click events
  - Draws line and rectangle
- **Clean code organization**:
  - Separate files (HTML/CSS/JS/docs)
  - Reusable functions
- **Extensible**:
  - New shapes (circle, triangle) can be added by extending `drawShape()`
  - Fill options can be added with small changes.

---

## 5) Possible Enhancements (Optional)

- Add shape preview while moving mouse before second click.
- Add undo/redo using stack operations.
- Add filled rectangle toggle.
- Save drawing as image using `canvas.toDataURL()`.

These are optional and not required for the current task.
