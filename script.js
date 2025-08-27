function calculateBMI() {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  let unit = document.getElementById("unit").value;

  if (weight > 0 && height > 0) {
    // Convert feet to meters if needed
    if (unit === "ft") {
      height = height * 0.3048; 
    }

    // BMI formula
    let bmi = weight / (height * height);
    let category = "";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = "Normal weight";
    } else if (bmi >= 25 && bmi < 29.9) {
      category = "Overweight";
    } else {
      category = "Obese";
    }

    document.getElementById("result").innerText =
      "Your BMI is " + bmi.toFixed(2) + " (" + category + ")";
  } else {
    document.getElementById("result").innerText = "Please enter valid weight and height.";
  }
}
