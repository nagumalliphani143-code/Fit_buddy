let waterCount = 0;
let totalCalories = 0;

// BMI Calculator
function calculateBMI() {
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("bmiResult");

  if (!height || !weight) {
    result.textContent = "Please enter both height and weight.";
    return;
  }

  const bmi = weight / ((height / 100) ** 2);
  let category = "";

  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal weight";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";

  result.textContent = `Your BMI is ${bmi.toFixed(2)} (${category})`;
}

// Water Tracker
function addWater() {
  waterCount++;
  document.getElementById("waterCount").textContent = waterCount;
}

// Workout Planner
function addWorkout() {
  const name = document.getElementById("exerciseName").value.trim();
  const duration = document.getElementById("exerciseDuration").value.trim();
  const workoutList = document.getElementById("workoutList");

  if (name === "" || duration === "") {
    alert("Please enter exercise name and duration.");
    return;
  }

  const li = document.createElement("li");
  li.textContent = `${name} - ${duration} min`;
  workoutList.appendChild(li);

  document.getElementById("exerciseName").value = "";
  document.getElementById("exerciseDuration").value = "";
}

// Calories Tracker
function addCalories() {
  const foodName = document.getElementById("foodName").value.trim();
  const calories = parseInt(document.getElementById("foodCalories").value);
  const foodList = document.getElementById("foodList");

  if (foodName === "" || !calories) {
    alert("Please enter food name and calories.");
    return;
  }

  totalCalories += calories;
  document.getElementById("totalCalories").textContent = totalCalories;

  const li = document.createElement("li");
  li.textContent = `${foodName} - ${calories} cal`;
  foodList.appendChild(li);

  document.getElementById("foodName").value = "";
  document.getElementById("foodCalories").value = "";
}