// Replace with your OpenWeatherMap API key
const API_KEY = "d222432ef659e5f943fcc73a5410b0d9";

// Enter latitude and longitude
const latitude = 28.6139;  // Example: New Delhi
const longitude = 77.2090; // Example: New Delhi

// API URL
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${28.6139}&lon=${77.2090}&appid=${API_KEY}&units=metric`;

// Fetch weather data
fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log("Weather Data for Latitude:", latitude, "Longitude:", longitude);
    console.log(data)
  })
  .catch(error => console.error("Error fetching weather data:", error));
