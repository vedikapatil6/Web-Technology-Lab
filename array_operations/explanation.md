# Code Explanation

This document explains the logic and implementation details of the Array Operations project.

## 1. User Interface (`index.html` and `style.css`)
The UI is constructed using semantic HTML5 elements. 
- It consists of an input section for the array, a controls section containing buttons for reverse and sorting operations, a search section for inputting a search value along with search buttons, and a result display section.
- The styling is applied using vanilla CSS (`style.css`). A minimalist light theme is achieved using three primary colors:
  - Background Light Gray (`#f8f9fa`)
  - Container White (`#ffffff`)
  - Accent Blue (`#0d6efd`) for buttons and headings.
  - Dark text color (`#212529`) for readability.
- CSS Flexbox is used on the `body` to center the application container both vertically and horizontally on the screen.

## 2. JavaScript Logic (`script.js`)

The JavaScript file handles all user interactions and logical operations. It has been strictly written without any comments as per the project requirements.

### DOM Elements Initialization
At the beginning of the script, references to all necessary HTML elements (inputs, buttons, and the display paragraph) are stored in variables using `document.getElementById()`.

### Helper Functions
- `getArray()`: Reads the value from the array input field, trims white spaces, splits the string by commas, converts each item into a Number type, and filters out any invalid numbers (`NaN`). It returns a clean array of numbers.
- `displayResult(message)`: Takes a string message and updates the `textContent` of the result display area.

### Event Listeners
Event listeners are attached to each button to trigger the corresponding operation when a click event occurs.

#### Reverse Operation
When the reverse button is clicked, it fetches the array using `getArray()`. If the array is valid and not empty, it uses the built-in `Array.prototype.reverse()` method to reverse the elements in place and then displays the result by joining the array elements back into a string.

#### Sort Operations
- **Bubble Sort**: Iterates through the array and repeatedly swaps adjacent elements if they are in the wrong order. This process is repeated until no more swaps are needed.
- **Insertion Sort**: Builds the final sorted array one item at a time. It takes the next element and places it into its correct position within the already sorted part of the array.
- **Merge Sort**: Implements the classic divide-and-conquer algorithm. It recursively splits the array into two halves until each half contains a single element. Then, it merges the sorted halves back together using a helper function `merge()`.
- **Quick Sort**: Implements another divide-and-conquer algorithm. It selects the last element as the pivot, partitions the remaining elements into two arrays (`left` for smaller elements, `right` for larger ones), and recursively sorts these partitions before combining them.

#### Linear Search
The linear search iterates through the array from start to finish using a standard `for` loop. It compares each element with the target search value. If a match is found, it records the current index and breaks out of the loop. If the loop completes without finding the target, it indicates that the value is not present in the array.

#### Binary Search
Since the binary search algorithm requires a sorted array to function correctly, the script first creates a copy of the input array and sorts it in ascending order using `[...originalArr].sort((a, b) => a - b)`. 
It then initializes `left` and `right` pointers representing the boundaries of the search space. A `while` loop runs as long as `left` is less than or equal to `right`. In each iteration, it calculates the middle index `mid`. 
- If the middle element matches the target, the search is successful.
- If the middle element is less than the target, the search space is narrowed to the right half (`left = mid + 1`).
- If the middle element is greater than the target, the search space is narrowed to the left half (`right = mid - 1`).
Finally, the script displays whether the item was successfully found using this approach.
