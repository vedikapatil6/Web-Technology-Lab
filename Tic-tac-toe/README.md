# PHP Tic-Tac-Toe Game

A server-side Tic-Tac-Toe game built entirely with PHP for game logic and state management, using modern CSS for a sleek UI.

## Features
- **Session-Based State**: The game board, current player turn, and winner status are managed purely via PHP `$_SESSION`.
- **Dynamic Turn Switching**: Automatically alternates between Player X and Player O.
- **Win & Draw Detection**: Implements logic to check all rows, columns, and diagonals for a winner, or declares a draw if the board is full.
- **Modern UI**: Uses CSS Grid for the game board, Google Fonts (Poppins), background gradients, and glassmorphism effects for a premium look.
- **Reset Functionality**: Easy reset button that clears the session and starts a new game.

## How to run this project

1. Ensure you have a local PHP environment setup (like XAMPP, WAMP, or MAMP).
2. Clone or download this repository.
3. Place the `Tic-tac-toe` folder inside your server's root directory (e.g., `htdocs` for XAMPP).
4. Start your Apache server.
5. Open your browser and navigate to `http://localhost/Tic-tac-toe/index.php` (or the corresponding URL based on your local server configuration).
6. Play the game by clicking the grid cells!
