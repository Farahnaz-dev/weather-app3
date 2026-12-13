function displayTemperature(response) {
  let temperature = Math.round(response.data.temperature.current);

  document.querySelector("#current-city").textContent = response.data.city;
  document.querySelector("#current-temperature").textContent = temperature;
  document.querySelector("#weather-description").textContent =
    response.data.condition.description;
  document.querySelector("#humidity").textContent =
    response.data.temperature.humidity;

  let windSpeed = response.data.wind.speed;
  document.querySelector("#wind-speed").textContent =
    Math.round(windSpeed * 3.6);

  let icon = document.querySelector("#weather-icon");
  icon.src = response.data.condition.icon;
  icon.alt = response.data.condition.description;
}

function search(city) {
  let apiKey = "b2a5adcct04b33178913oc335f405433";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;

  axios
    .get(apiUrl)
    .then(displayTemperature)
    .catch(function () {
      document.querySelector("#weather-description").textContent =
        "City not found. Please try again.";
    });
}

function handleSearch(event) {
  event.preventDefault();

  let city = document.querySelector("#search-input").value.trim();

  if (city) {
    search(city);
  }
}

function formatDate(date) {
  let days = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
  ];

  let hours = String(date.getHours()).padStart(2, "0");
  let minutes = String(date.getMinutes()).padStart(2, "0");

  return `${days[date.getDay()]} ${hours}:${minutes}`;
}

document.querySelector("#search-form").addEventListener("submit", handleSearch);

document.querySelector("#current-date").textContent = formatDate(new Date());

search("Paris");