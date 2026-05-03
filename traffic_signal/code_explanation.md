# Code Explanation: Traffic Signal System

This document provides a detailed breakdown of the functionality and implementation of the Traffic Signal project. In adherence to the project requirements, the source code files do not contain any comments.

## 1. HTML (`index.html`)
The HTML file sets up the structure of the application.
- It includes a main container `div` to hold everything centrally.
- Inside the container, there is a `div` with the class `traffic-light` representing the physical box of the signal.
- Inside the box, three `div` elements represent the red, yellow, and green lights. Each has a common `light` class and a specific color class (`red`, `yellow`, `green`) along with a unique ID for JavaScript manipulation.
- Below the traffic light, there is a `controls` container with two buttons: "Auto Mode" and "Stop", which allow user interaction.

## 2. CSS (`style.css`)
The stylesheet is responsible for the light theme, the 2-3 color palette restriction, and the glowing LED effects.
- **Theme and Layout:** The `body` uses flexbox to center the content vertically and horizontally. It applies a light gray background (`#f0f0f0`) and dark gray text (`#333`) to satisfy the light theme requirement.
- **Traffic Light Box:** The `.traffic-light` class creates a dark blue-gray (`#2c3e50`) container with rounded corners and a soft drop shadow, creating a realistic housing for the lights.
- **Lights Base State:** The `.light` class gives the circular shape to the lights using `border-radius: 50%` and sets their default off-state to a very dark color (`#111`) with an inset-like border.
- **Glowing LED Effects:** When a light is active, the `.active` class is appended via JavaScript. CSS rules like `.light.red.active` change the `background-color` to a bright hue and apply a heavy `box-shadow` matching the color with transparency (e.g., `rgba(255, 71, 87, 0.6)`). This shadow creates the optical illusion of a glowing LED light spreading into the environment.
- **Buttons:** Simple styling for the control buttons to match the dark blue-gray of the traffic light housing, including a hover state for better UX.

## 3. JavaScript (`script.js`)
The JavaScript file orchestrates the state changes of the traffic lights using timeouts.
- **DOM Elements:** The script begins by grabbing references to the three light elements and the two control buttons using `getElementById`.
- **State Management:** A variable `activeTimeout` is used to keep track of the currently running `setTimeout` process. This is crucial for stopping the sequence.
- **Helper Functions:** `clearLights()` removes the `active` class from all three light elements, effectively turning them off.
- **Sequence Logic:** The `runSequence()` function is the core of the application.
  - It clears all lights.
  - It immediately activates the red light.
  - It schedules a timeout to clear lights and activate the green light after 4 seconds.
  - Inside that timeout, it schedules another timeout to activate the yellow light after 4 seconds.
  - Finally, it schedules another timeout to call `runSequence()` again after 2 seconds, creating an infinite loop (Red -> Green -> Yellow -> Red...).
- **Control Functions:** 
  - `startAutoMode()` checks if a sequence is already running. If not, it triggers `runSequence()`.
  - `stopMode()` uses `clearTimeout()` to cancel any pending state changes and clears all lights.
- **Event Listeners:** Click events are attached to the buttons to trigger the respective control functions.
- **Initialization:** `startAutoMode()` is called at the very end to ensure the traffic light starts automatically when the page loads.
