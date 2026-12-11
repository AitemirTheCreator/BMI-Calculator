const express = require('express');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static('public'));

// POST route for BMI calculation
app.post('/calculate-bmi', (req, res) => {

    // Get user input
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Validate input
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
       return res.send(`
    <link rel="stylesheet" href="/style.css">
    <div class="container">
        <div class="error">
            Invalid input! Please enter positive numbers.
        </div>
        <a href="/" class="back-link">Try Again</a>
    </div>
`);
    }

    // Calculate BMI
    const bmi = weight / (height * height);

    // Determine BMI category
    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
    } else if (bmi >= 30) {
        category = 'Obese';
    } else {
        category = 'BMI category is not defined';
    }

    // Send result to browser
    
// Choose CSS class for BMI category
let categoryClass;

if (category === 'Underweight') {
    categoryClass = 'underweight';
} else if (category === 'Normal weight') {
    categoryClass = 'normal';
} else if (category === 'Overweight') {
    categoryClass = 'overweight';
} else if (category === 'Obese') {
    categoryClass = 'obese';
} else {
    categoryClass = 'error';
}

// Display styled result
res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

        <div class="container">

            <h1>Your BMI Result</h1>

            <div class="result ${categoryClass}">
                <h2>BMI: ${bmi.toFixed(2)}</h2>
                <p>Category: ${category}</p>
            </div>

            <a href="/" class="back-link">
                Calculate Again
            </a>

        </div>

    </body>
    </html>
`);

});

// Start server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
