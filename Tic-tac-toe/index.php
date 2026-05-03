<?php
session_start();

// Initialize board
if (!isset($_SESSION['board'])) {
    $_SESSION['board'] = array_fill(0, 9, '');
    $_SESSION['player'] = 'X';
    $_SESSION['winner'] = '';
}

// Reset game
if (isset($_POST['reset'])) {
    session_destroy();
    header("Location: index.php");
    exit();
}

// Check winner function
function checkWinner($b) {
    $wins = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // cols
        [0,4,8],[2,4,6]          // diagonals
    ];

    foreach ($wins as $w) {
        if ($b[$w[0]] != '' && $b[$w[0]] == $b[$w[1]] && $b[$w[1]] == $b[$w[2]]) {
            return $b[$w[0]];
        }
    }
    
    if (!in_array('', $b)) {
        return 'Draw';
    }
    
    return '';
}

// Handle move
if (isset($_POST['cell']) && $_SESSION['winner'] == '') {
    $cell = $_POST['cell'];

    if ($_SESSION['board'][$cell] == '') {
        $_SESSION['board'][$cell] = $_SESSION['player'];
        $_SESSION['winner'] = checkWinner($_SESSION['board']);
        if ($_SESSION['winner'] == '') {
            $_SESSION['player'] = ($_SESSION['player'] == 'X') ? 'O' : 'X';
        }
    }
}

$winner = $_SESSION['winner'] ?? '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tic Tac Toe Matrix</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>

<div class="container">
    <h1>Tic Tac Toe</h1>

    <div class="status">
        <?php if ($winner == 'Draw'): ?>
            <h2 class="draw">It's a Draw!</h2>
        <?php elseif ($winner != ''): ?>
            <h2 class="win">Winner: Player <?php echo $winner; ?>!</h2>
        <?php else: ?>
            <h2 class="turn">Player <?php echo $_SESSION['player']; ?>'s Turn</h2>
        <?php endif; ?>
    </div>

    <form method="POST">
        <div class="grid">
            <?php for ($i = 0; $i < 9; $i++): 
                $val = $_SESSION['board'][$i];
                $class = $val ? strtolower($val) : '';
            ?>
                <button type="submit" name="cell" value="<?php echo $i; ?>" class="cell <?php echo $class; ?>" <?php echo ($val != '' || $winner != '') ? 'disabled' : ''; ?>>
                    <?php echo $val; ?>
                </button>
            <?php endfor; ?>
        </div>

        <button type="submit" name="reset" class="reset">Reset Game</button>
    </form>
</div>

</body>
</html>