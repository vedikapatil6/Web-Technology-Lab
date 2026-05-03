# Responsive Canvas Shape Drawer

This project is a simple and responsive HTML canvas application.
It captures mouse click events and draws shapes (line or rectangle) using two points:

- 1st click: starting point
- 2nd click: ending point

## Features

- Responsive canvas that adjusts with window size
- Shape selection (`Line` and `Rectangle`)
- Color picker for stroke color
- Line width slider
- Clear canvas button
- Simple and clean UI for easy use

## Project Structure

- `index.html` - page structure and controls
- `styles.css` - responsive layout and styling
- `script.js` - canvas logic and event handling
- `CODE_EXPLANATION.md` - detailed code explanation

## How to Run

1. Download or copy the project files.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).
3. Use the controls and click on the canvas to draw.

## How Drawing Works

1. Choose shape type (line/rectangle).
2. Click first point on canvas.
3. Click second point on canvas.
4. Shape is drawn between those two points.

## Notes

- The app stores shape data and redraws when the canvas is resized.
- Rectangle can be drawn in any direction (depends on second click position).
