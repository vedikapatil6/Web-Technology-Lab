# Detailed Code Explanation — Q6

This document explains the logic and structure of the Electricity Bill Calculator.

## 1. User Interface (`index.php` & `style.css`)
The UI is built with responsive CSS. 
- It uses a central `container` with a `max-width` of 500px, centering it on large screens and making it span the screen seamlessly on mobile devices.
- A `<form>` uses the `POST` method to submit data to the exact same page (`action=""`). 
- The `input` type is set to `number` with `step="any"` and `min="0"` to enforce numerical entry directly on the frontend.
- The `style.css` file implements a minimal light theme using three core colors: `#f8fafc` (Background Light Gray), `#ffffff` (Card White), and `#10b981` (Accent Emerald Green).

## 2. Server-side Logic (`index.php`)
The PHP block at the top of the file handles all the computation. There are absolutely no comments inside this logic block as per the project requirements.

### Form Submission Check
- It checks if the `$_SERVER['REQUEST_METHOD']` is exactly equal to `POST` to determine if it should calculate the bill or just display the empty form.

### Validation
- It extracts the `units` input securely.
- It validates the input to ensure it is not empty, is numeric, and is greater than or equal to zero. If any of these checks fail, an error string is generated and displayed in the UI.

### Slab Calculation Logic
If the input is valid, it proceeds to the calculation using an `if-elseif-else` ladder.

- **Condition 1 (<= 50 units)**: 
  The formula is simply `units * 3.50`.

- **Condition 2 (<= 150 units)**: 
  This covers the first 50 units fully, plus the remainder. 
  Formula: `(50 * 3.50) + ((units - 50) * 4.00)`.

- **Condition 3 (<= 250 units)**: 
  This covers the first 50 units and the next 100 units fully, plus the remainder. 
  Formula: `(50 * 3.50) + (100 * 4.00) + ((units - 150) * 5.20)`.

- **Condition 4 (> 250 units)**: 
  This covers all three previous slabs fully, plus whatever remains above 250. 
  Formula: `(50 * 3.50) + (100 * 4.00) + (100 * 5.20) + ((units - 250) * 6.50)`.

### Output Formatting
- The computed total is stored in the `$billAmount` variable.
- In the HTML section, if `$billAmount` is not null, it generates a result card.
- `number_format($billAmount, 2)` is used to ensure the final monetary value is always displayed with exactly two decimal places (e.g., `175.00` instead of `175`).
