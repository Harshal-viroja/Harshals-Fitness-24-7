const bmrForm = document.querySelector(".bmrform");

bmrForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get input values
    const age = Number(document.getElementById("age").value);
    const height = Number(document.getElementById("Height").value);
    const weight = Number(document.getElementById("Weight").value);

    const activity = Number(document.getElementById("activity").value);

    const result = document.getElementById("result");

    // Get selected gender
    const gender = document.querySelector('input[name="Gender"]:checked');

    // Validate inputs
    if (!age || !height || !weight || !activity || !gender) {
        result.innerHTML = "Please fill in all fields.";
        return;
    }

    if (age < 15 || age > 100) {
        result.innerHTML = "Please enter an age between 15 and 100.";
        return;
    }

    if (height < 100 || height > 250) {
        result.innerHTML = "Please enter a valid height in cm.";
        return;
    }

    if (weight < 20 || weight > 300) {
        result.innerHTML = "Please enter a valid weight in kg.";
        return;
    }

    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;

    if (gender.value === "Male") {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // Calculate daily calorie requirements
    const dailyCalories = bmr * activity;

    // Display results
    result.innerHTML = `
        <h3>Your Results</h3>

        <p>Your BMR is:</p>
        <h2>${Math.round(bmr)} Calories/day</h2>

        <p>Your estimated daily calorie requirement is:</p>
        <h2>${Math.round(dailyCalories)} Calories/day</h2>

        <p class="bmr-message">
            This is an estimate of the calories your body
            needs based on your activity level.
        </p>
    `;

});

// Clear results when reset button is clicked
bmrForm.addEventListener("reset", function() {
    document.getElementById("result").innerHTML = "";
});