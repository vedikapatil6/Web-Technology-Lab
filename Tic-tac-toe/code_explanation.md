# Code Explanation

## `index.php`
This file contains the core game logic and the HTML structure.

- **Session Initialization**: `session_start()` is called at the very beginning. If `$_SESSION['board']` does not exist, we initialize an empty board array of 9 elements, set the starting player to 'X', and set the winner to an empty string. This allows state persistence across form submissions.
- **Reset Logic**: If the `reset` POST request is received, `session_destroy()` is called to wipe the game data, and the page is reloaded via a `header()` redirect.
- **Win Detection (`checkWinner`)**: We define a multidimensional array containing all winning combinations (rows, columns, diagonals). The function iterates through these combinations. If any line contains identical, non-empty markers, that marker ('X' or 'O') is returned as the winner. If no winner is found but the board is fully populated (no empty strings in the array), it returns 'Draw'.
- **Move Handling**: When a cell button is clicked, a POST request is sent containing the cell index (`$_POST['cell']`). If the game is not already won and the clicked cell is empty, the current player's marker is placed in the `$_SESSION['board']` array. The code then checks for a winner. If the game is still ongoing, the turn switches to the other player.
- **HTML & Dynamic Rendering**: The HTML body renders the grid using a `for` loop that iterates 9 times. It generates 9 `<button>` elements inside a form. The buttons are conditionally disabled if they are already occupied or if the game has ended. Player turns, win states, and draw messages are dynamically rendered in the status area using embedded PHP conditionals.

## `styles.css`
This file applies modern aesthetics and layout styling.

- **Layout & Container**: Uses Flexbox on the `body` to center the game board vertically and horizontally. The `.container` utilizes glassmorphism (`backdrop-filter: blur`, semi-transparent background) over a dark gradient body background.
- **Typography & Status**: Uses the Google Font 'Poppins'. Text features gradient coloring (`-webkit-linear-gradient` and `-webkit-text-fill-color: transparent`) for the main heading, and specific distinct colors for win (green), draw (yellow), and player markers.
- **Game Grid**: Utilizes CSS Grid (`display: grid`) to create a 3x3 layout.
- **Cell Styling**: Instead of drawing an external border around the whole grid, specific cells (1-6) have bottom borders, and specific columns (1, 4, 7 and 2, 5, 8) have right borders to create the classic hash-mark board pattern (`#`). The buttons transition smoothly on hover.
- **Disabled State & Reset Button**: Buttons change their cursor to `not-allowed` when disabled. The reset button uses a bright red gradient and incorporates scale animations on hover and active states for better interactivity.
