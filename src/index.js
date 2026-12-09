// Webpack follows this import and includes the starter stylesheet.
import "./styles.css";

// JavaScript writes loading, success, and error messages into this paragraph.
const status = document.querySelector("#status");

// The form is added in the next HTML step. Until then, this is null,
// which means querySelector didn't find an element with that ID.
const searchForm = document.querySelector("#weather-search");

const weatherEndpoint =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

async function fetchWeather(location) {
    // Turn a city such as "Boston, MA" into URL-safe text so its comma
    // and space can travel as part of the address.
    const city = encodeURIComponent(location);

    // These options go after the ? in the URL. Ask for Fahrenheit,
    // current conditions, and daily forecasts in JSON format.
    const options = new URLSearchParams({
        unitGroup: "us",
        include: "current,days",
        contentType: "json",
    });

    // First wait. Send the request and wait for the HTTP reply.
    const response = await fetch(`${weatherEndpoint}/${city}?${options}`);

    // Even an error status is a reply. Throw so showWeather() can display it.
    if (!response.ok) {
        throw new Error(`Visual Crossing returned HTTP ${response.status}.`);
    }

    // Second wait. Read the reply's JSON body as a JavaScript object.
    const data = await response.json();
    return data;
}

function toForecast(data) {
    // This function works with data we've already received.
    // It doesn't send another request, so it doesn't need async or await.
    const current = data.currentConditions;

    // slice(0, 3) keeps up to three entries, starting at index 0.
    // map() takes each of those entries and creates a smaller object for it.
    // If the API leaves out days, ?? [] lets us work with an empty list.
    const days = (data.days ?? []).slice(0, 3).map((day) => {
        return {
            date: day.datetime,
            highF: day.tempmax,
            lowF: day.tempmin,
            conditions: day.conditions,
        };
    });

    return {
        location: data.resolvedAddress ?? data.address,
        // ?. safely reads a field when current conditions are available.
        // ?? supplies a fallback if a field is missing. A temperature of 0 stays 0.
        temperatureF: current?.temp ?? null,
        conditions: current?.conditions ?? "Conditions unavailable",
        days,
    };
}

async function showWeather(location) {
    status.textContent = `Requesting the forecast for ${location}…`;

    try {
        // Fetch the complete reply first, then turn it into our smaller object.
        const data = await fetchWeather(location);
        const forecast = toForecast(data);

        // For this checkpoint, keep the forecast in Console so we can inspect it.
        console.log("Forecast ready for the page:", forecast);
        status.textContent = `Weather received for ${forecast.location}. Open the Console to inspect it.`;
    } catch (error) {
        status.textContent = `Weather request failed. ${error.message}`;
        console.error("Weather request failed:", error);
    }
}

if (searchForm) {
    // This branch starts working after you paste in the search form.
    const locationInput = document.querySelector("#location");
    const searchButton = searchForm.querySelector("button");

    searchForm.addEventListener("submit", async (event) => {
        // Submit normally reloads or navigates the page. Keep the browser here
        // so we can fetch the weather and update the status in place.
        event.preventDefault();

        // Remove spaces around the city. A box containing only spaces becomes empty.
        const location = locationInput.value.trim();
        if (!location) {
            status.textContent = "Enter a city or ZIP code first.";
            locationInput.focus();
            return;
        }

        // Block a second submission while this search is in progress.
        searchButton.disabled = true;
        try {
            await showWeather(location);
        } finally {
            // Re-enable the button whether the request worked or failed.
            searchButton.disabled = false;
        }
    });
} else {
    // While we test the smaller object, request Boston automatically.
    // Once the form exists, pressing Search will start the request instead.
    showWeather("Boston, MA");
}