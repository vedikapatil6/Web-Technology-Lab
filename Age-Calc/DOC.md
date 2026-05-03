# Age Calculator - Code Explanation

This project contains:

1. `index.html` for structure
2. `styles.css` for basic styling
3. `age-calculator.js` for age calculation logic

---

## 1) UI structure (HTML + CSS)

`index.html` contains:

- A title (`h2`)
- A birth date input (`input type="date"`)
- A calculate button
- An output paragraph (`#ageOutput`)

`styles.css` gives a basic card-style UI with center alignment.

---

## 2) JavaScript initialization

The logic starts with an IIFE (Immediately Invoked Function Expression):

```js
(function initAgeCalculator() {
  // ...
})();
```

Then it gets references to existing HTML elements:

```js
var input = document.getElementById("birthDate");
var button = document.getElementById("calculateBtn");
var output = document.getElementById("ageOutput");
```

## 3) Event listener

When the user clicks **Calculate Age**, this function runs:

```js
button.addEventListener("click", function calculateAge() {
  // ...
});
```

This is the main logic block.

---

## 4) Input validation

The script checks:

1. Is a birth date selected?
2. Is the birth date not in the future?

If invalid, it shows a user-friendly message and stops.

---

## 5) Age calculation logic

The basic difference is:

- `years = today year - birth year`
- `months = today month - birth month`
- `days = today date - birth date`

But raw subtraction can produce negatives.  
So the code uses borrowing logic:

### A) If days are negative

- Reduce months by 1.
- Add the number of days from the previous month to `days`.

This normalizes day count.

### B) If months are negative

- Reduce years by 1.
- Add 12 to months.

This normalizes month count.

After normalization, values become a valid age format.

---

## 6) Final output format

Output is shown like:

`Age: X years, Y months, Z days`

Example:

`Age: 20 years, 3 months, 14 days`

---

## 7) Why this approach is useful

- Simple and beginner friendly.
- Uses plain JavaScript only (no libraries).
- Handles common edge cases (future date, empty input, negative day/month differences).
- Easy to copy into lab exam or assignment projects.

---

## 8) Notes

- Age depends on the system date/time of the user's machine.
- `input type="date"` format display may vary by browser/OS locale.
- Core logic remains the same across modern browsers.
