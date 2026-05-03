<?php
$units = '';
$billAmount = null;
$breakdown = [];
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = trim($_POST['units'] ?? '');

    if ($input === '' || !is_numeric($input) || $input < 0) {
        $error = 'Please enter a valid positive number for units.';
    } else {
        $units = (float)$input;
        $total = 0;
        $breakdown = [];

        if ($units <= 50) {
            $cost = $units * 3.50;
            $total += $cost;
            if ($units > 0) {
                $breakdown[] = ["First $units units (@ Rs. 3.50)", $cost];
            } else {
                $breakdown[] = ["0 units consumed", 0];
            }
        } elseif ($units <= 150) {
            $cost1 = 50 * 3.50;
            $rem = $units - 50;
            $cost2 = $rem * 4.00;
            $total = $cost1 + $cost2;
            $breakdown[] = ["First 50 units (@ Rs. 3.50)", $cost1];
            $breakdown[] = ["Next $rem units (@ Rs. 4.00)", $cost2];
        } elseif ($units <= 250) {
            $cost1 = 50 * 3.50;
            $cost2 = 100 * 4.00;
            $rem = $units - 150;
            $cost3 = $rem * 5.20;
            $total = $cost1 + $cost2 + $cost3;
            $breakdown[] = ["First 50 units (@ Rs. 3.50)", $cost1];
            $breakdown[] = ["Next 100 units (@ Rs. 4.00)", $cost2];
            $breakdown[] = ["Next $rem units (@ Rs. 5.20)", $cost3];
        } else {
            $cost1 = 50 * 3.50;
            $cost2 = 100 * 4.00;
            $cost3 = 100 * 5.20;
            $rem = $units - 250;
            $cost4 = $rem * 6.50;
            $total = $cost1 + $cost2 + $cost3 + $cost4;
            $breakdown[] = ["First 50 units (@ Rs. 3.50)", $cost1];
            $breakdown[] = ["Next 100 units (@ Rs. 4.00)", $cost2];
            $breakdown[] = ["Next 100 units (@ Rs. 5.20)", $cost3];
            $breakdown[] = ["Above 250: $rem units (@ Rs. 6.50)", $cost4];
        }

        $billAmount = $total;
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Electricity Bill Calculator</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Electricity Bill Calculator</h1>
        
        <div class="card">
            <form method="POST" action="">
                <div class="form-group">
                    <label for="units">Enter Units Consumed:</label>
                    <input type="number" id="units" name="units" step="any" min="0" value="<?= htmlspecialchars((string)$units) ?>" required>
                </div>
                <button type="submit" class="btn">Calculate Bill</button>
            </form>

            <?php if ($error !== ''): ?>
                <div class="msg error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>

            <?php if ($billAmount !== null): ?>
                <div class="result">
                    <h3>Calculation Result</h3>
                    <div class="result-row">
                        <span>Units Consumed:</span>
                        <strong><?= htmlspecialchars((string)$units) ?> Units</strong>
                    </div>
                    <div class="breakdown-section">
                        <h4>Charge Breakdown:</h4>
                        <?php foreach ($breakdown as $row): ?>
                            <div class="result-row breakdown">
                                <span><?= htmlspecialchars($row[0]) ?></span>
                                <span>Rs. <?= number_format($row[1], 2) ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                    
                    <div class="result-row total">
                        <span>Total Bill Amount:</span>
                        <strong>Rs. <?= number_format($billAmount, 2) ?></strong>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>
