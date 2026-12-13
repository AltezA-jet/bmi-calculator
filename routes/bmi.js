const express = require("express");
const router = express.Router();

router.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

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

  res.send(`Your BMI is ${bmi.toFixed(1)} (${category}) `);
});

module.exports = router;
