// Program: User Interaction with Validation

// Declare constants and variables
const MIN_AGE = 0;
const MAX_AGE = 120;
let userName = "";
let userAge = 0;

// Ask for user name
userName = prompt("Enter your name:");

// Validate name
if (!userName || userName.trim() === "") {
  console.error("Invalid name input.");
  alert("You must enter a valid name.");
} else {
  console.log(`Name entered: ${userName}`);

  // Ask for age
  let ageInput = prompt("Enter your age:");

  // Convert age to number
  userAge = Number(ageInput);

  // Validate age
  if (isNaN(userAge)) {
    console.error("Age must be a number.");
    alert("Age must be a numeric value.");
  } else if (userAge < MIN_AGE || userAge > MAX_AGE) {
    console.error("Age out of valid range.");
    alert("Please enter a realistic age (0–120).");
  } else {
    console.log(`Age entered: ${userAge}`);

    // Dynamic messages based on conditions
    if (userAge < 18) {
      alert(`Hello ${userName}, you are a minor.`);
    } else if (userAge >= 18 && userAge < 60) {
      alert(`Hello ${userName}, you are an adult.`);
    } else {
      alert(`Hello ${userName}, you are a senior.`);
    }
  }
}
