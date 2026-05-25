const conditions = [
    "Clear Sky",
    "Partly Cloudy",
    "Light Breeze",
    "Sunny",
    "Mild Weather",
    "Fresh Air",
    "Cloudy"
];

document.getElementById("searchButton").addEventListener("click", showWeather);
document.getElementById("cityInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        showWeather();
    }
});

function showWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        document.getElementById("errorMessage").textContent = "Please enter a city.";
        return;
    }

    document.getElementById("errorMessage").textContent = "";

    const seed = city.toLowerCase().split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);

    document.getElementById("cityName").textContent = city.charAt(0).toUpperCase() + city.slice(1);
    document.getElementById("temperature").textContent = 10 + (seed % 25);
    document.getElementById("humidity").textContent = 35 + (seed % 55);
    document.getElementById("wind").textContent = ((seed % 60) / 10 + 1).toFixed(1);
    document.getElementById("air").textContent = ["Good", "Moderate", "Clean"][seed % 3];
    document.getElementById("condition").textContent = conditions[seed % conditions.length];

    document.getElementById("placeholder").classList.add("hidden");
    document.getElementById("weatherCard").classList.remove("hidden");
}
