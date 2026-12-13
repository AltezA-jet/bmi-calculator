const express = require("express");
const router = express.Router();

router.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (!(weight > 0) || !(height > 0)) {
    return res.status(400).send("Weight and height must be positive numbers");
  }

  const bmi = weight / (height * height);

  let category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 24.9) {
    category = "Normal weight";
  } else if (bmi < 29.9) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  const className = category.split(" ")[0].toLowerCase();

  res.send(`
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/style.css">
    <div class="card">
      <h2 class="${className}">Your BMI is ${bmi.toFixed(1)} (${category})</h2>
      <a href="/">Calculate again</a>
    </div>
  `);
});

module.exports = router;
