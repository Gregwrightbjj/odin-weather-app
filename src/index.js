import "./styles.css";

// The selectors match IDs in index.html. Each variable holds the actual
// element we want to read from or write to.
const searchForm = document.querySelector("#weather-search");
const locationInput = document.querySelector("#location");
const searchButton = searchForm.querySelector('button[type="submit"]');
const statusMessage = document.querySelector("#status");
const forecastSection = document.querySelector("#forecast");
const forecastLocation = document.querySelector("#forecast-location");
const temperature = document.querySelector("#current-temperature");
const conditions = document.querySelector("#current-conditions");
const forecastDays = document.querySelector("#forecast-days");
const noDays = document.querySelector("#no-days");
const unitToggle = document.querySelector("#unit-toggle");

const weatherEndpoint =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

// Keep the most recent successful search in memory. null means we
// haven't received a forecast yet. The app starts in Fahrenheit.
let forecast = null;
let showCelsius = false;

async function fetchWeather(location) {
  // Encode the location so commas and spaces can go inside the URL.
  const city = encodeURIComponent(location);

  // Ask for current conditions and daily forecasts in US units.
  // The browser can convert the temperatures later using these same numbers.
  const options = new URLSearchParams({
    unitGroup: "us",
    include: "current,days",
    contentType: "json",
  });

  // First wait for the HTTP reply so we can check whether it succeeded.
  const response = await fetch(`${weatherEndpoint}/${city}?${options}`);

  if (!response.ok) {
    throw new Error(`Visual Crossing returned HTTP ${response.status}.`);
  }

  // Then read the body of the reply and turn the JSON into JavaScript data.
  const data = await response.json();
  return data;
}

function toForecast(data, searchedLocation) {
  // Copy only the fields our page displays. Keep the original Fahrenheit
  // values so switching units never changes the stored numbers.
  const current = data.currentConditions;

  return {
    location: data.resolvedAddress ?? data.address ?? searchedLocation,
    temperatureF: current?.temp ?? null,
    conditions: current?.conditions ?? "Conditions unavailable",
    icon: current?.icon ?? "",
    // slice keeps the first three entries. map makes one smaller object per day.
    days: (data.days ?? []).slice(0, 3).map((day) => ({
      date: day.datetime,
      highF: day.tempmax,
      lowF: day.tempmin,
      conditions: day.conditions ?? "Conditions unavailable",
    })),
  };
}

function formatTemperature(fahrenheit) {
  // The API can leave a reading blank. A dash keeps it distinct from 0°.
  if (!Number.isFinite(fahrenheit)) {
    return "—";
  }

  if (showCelsius) {
    // Subtract 32 first, then multiply by 5/9. For example, 68°F becomes 20°C.
    const celsius = ((fahrenheit - 32) * 5) / 9;
    return `${Math.round(celsius)}°C`;
  }

  return `${Math.round(fahrenheit)}°F`;
}

function getWeatherTheme(icon) {
  // Visual Crossing's icon field is a short code, such as "rain" or
  // "clear-day". Use the code to pick the forecast heading's accent in CSS.
  if (icon.includes("snow")) return "snow";
  if (icon.includes("rain") || icon.includes("thunder")) return "rain";
  if (icon === "clear-day") return "clear";
  if (icon.endsWith("-night")) return "night";
  return "default";
}

function renderForecast() {
  // Render means putting the information we already have on the page.
  if (!forecast) return;

  forecastLocation.textContent = forecast.location;
  temperature.textContent = formatTemperature(forecast.temperatureF);
  conditions.textContent = forecast.conditions;

  // Reflect the current setting for screen readers and CSS.
  unitToggle.setAttribute("aria-pressed", String(showCelsius));

  // data-weather="rain", for example, selects the rain accent in styles.css.
  document.body.dataset.weather = getWeatherTheme(forecast.icon);

  // Build a fresh list in the chosen unit. replaceChildren is what keeps
  // an old city's forecast or duplicate rows from accumulating.
  const rows = forecast.days.map((day) => {
    const row = document.createElement("li");
    const date = document.createElement("time");
    const summary = document.createElement("p");
    const high = formatTemperature(day.highF);
    const low = formatTemperature(day.lowF);

    date.dateTime = day.date;
    date.textContent = day.date;
    summary.textContent = `${day.conditions} · High ${high} · Low ${low}`;

    row.append(date, summary);
    return row;
  });

  forecastDays.replaceChildren(...rows);
  noDays.hidden = rows.length > 0;
  forecastSection.hidden = false;
}

searchForm.addEventListener("submit", async (event) => {
  // Keep the page open. Our JavaScript will handle the search and update
  // the existing page in place.
  event.preventDefault();

  const location = locationInput.value.trim();

  // required handles an empty box. trim() also catches a box full of spaces.
  if (!location) {
    statusMessage.textContent = "Enter a city or ZIP code first.";
    locationInput.focus();
    return;
  }

  // Show the loading message and prevent a second search from
  // overlapping this one.
  searchButton.disabled = true;
  statusMessage.textContent = `Looking up ${location}…`;

  try {
    const data = await fetchWeather(location);
    forecast = toForecast(data, location);
    renderForecast();
    statusMessage.textContent = `Weather updated for ${forecast.location}.`;
  } catch (error) {
    // If a second search fails, leave the last successful forecast visible.
    statusMessage.textContent = `Could not load weather. ${error.message}`;
  } finally {
    // This runs whether the request succeeds or fails.
    searchButton.disabled = false;
  }
});

unitToggle.addEventListener("click", () => {
  // ! flips true to false or false to true. Draw the same forecast again
  // using the new unit. There is no fetch call in this click handler.
  showCelsius = !showCelsius;
  renderForecast();
});
