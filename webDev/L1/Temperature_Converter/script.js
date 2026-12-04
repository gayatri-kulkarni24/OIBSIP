
"use strict";

// Get HTML elements
const form = document.getElementById("converterForm");

const temperatureInput =
    document.getElementById("temperature");

const unitSelect =
    document.getElementById("unit");

const errorMessage =
    document.getElementById("errorMessage");

const resultsSection =
    document.getElementById("resultsSection");

// Result elements
const celsiusResult =
    document.getElementById("celsiusResult");

const fahrenheitResult =
    document.getElementById("fahrenheitResult");

const kelvinResult =
    document.getElementById("kelvinResult");

// Absolute zero in Celsius
const ABSOLUTE_ZERO = -273.15;

// Initially hide results
resultsSection.style.display = "none";

// Convert form submission
form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Clear previous error
    errorMessage.textContent = "";

    // Get input value
    const temperature = temperatureInput.valueAsNumber;

    // Get selected unit
    const selectedUnit = unitSelect.value;

    // Validate empty and invalid input
    if (
        temperatureInput.value.trim() === "" ||
        !Number.isFinite(temperature)
    ) {

        showError("Please enter a valid numeric temperature.");

        return;
    }

    // Convert input into Celsius first
    let celsius;

    if (selectedUnit === "celsius") {

        celsius = temperature;

    } else if (selectedUnit === "fahrenheit") {

        celsius = (temperature - 32) * 5 / 9;

    } else if (selectedUnit === "kelvin") {

        celsius = temperature - 273.15;

    } else {

        showError("Please select a valid temperature unit.");

        return;
    }

    // Check absolute zero
    if (celsius < ABSOLUTE_ZERO) {

        showError(
            "Invalid temperature! Temperature cannot be below absolute zero (-273.15°C)."
        );

        resultsSection.style.display = "none";

        return;
    }

    // Calculate all output units
    const fahrenheit = (celsius * 9 / 5) + 32;

    const kelvin = celsius + 273.15;

    // Display results
    displayResults(celsius, fahrenheit, kelvin);

});


// Display converted values
function displayResults(celsius, fahrenheit, kelvin) {

    // Format numbers to maximum 4 decimal places
    celsiusResult.textContent = formatTemperature(celsius) + " °C";

    fahrenheitResult.textContent = formatTemperature(fahrenheit) + " °F";

    kelvinResult.textContent = formatTemperature(kelvin) + " K";

    // Show result section
    resultsSection.style.display = "block";
}


// Format temperature values
function formatTemperature(value) {

    // Avoid displaying negative zero
    if (Math.abs(value) < 0.0000001) {
        value = 0;
    }

    return Number(value.toFixed(4)).toString();
}


// Display error messages
function showError(message) {

    errorMessage.textContent = message;

    resultsSection.style.display = "none";
}


// Clear old errors when user changes input
temperatureInput.addEventListener("input", function () {

    errorMessage.textContent = "";

});

unitSelect.addEventListener("change", function () {

    errorMessage.textContent = "";

});
