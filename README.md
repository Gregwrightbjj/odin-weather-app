# Project 12 · Weather App

A browser weather app built for [The Odin Project’s JavaScript course](https://www.theodinproject.com/lessons/node-path-javascript-weather-app). Enter a city or ZIP code. JavaScript asks Visual Crossing for the weather and displays the current conditions and up to three daily forecasts. The project practices turning a service’s reply into information someone can read and switching temperature units using the same saved reply.

**Live demo** [Open Weather App](https://gregwrightbjj.github.io/odin-weather-app/)

## Visual walkthrough

![Sample Portland forecast showing 68 degrees Fahrenheit and three forecast days](docs/screenshots/weather-app-sample-browser.png)

**How to read it.** The current temperature is above the daily cards. The screenshot uses sample data so you can see what a successful search looks like.

Run one search and change units. The city stays the same while the temperature display changes. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-weather-app.md)

## Try it

1. Enter a location such as `Seattle, WA` or `20772`.
2. Select **Search** or press **Enter**. The page shows a loading message while it waits for the weather service.
3. Select **Celsius (°C)** to switch the current temperature and daily highs and lows to Celsius. Select it again to go back to Fahrenheit.
4. Search for a second location. The forecast updates in place and keeps your current unit selection.

The page uses a dark navy background. The accent beside the location changes based on the current weather. If a new search fails, the last successful forecast stays visible while an error message explains what happened.


**What you just did.** You used one search to load a forecast. When you switch to Celsius, JavaScript converts the temperatures it already has. The forecast stays on the same place because the switch can use the data already on the page.

**Follow the gap between asking and getting an answer.** When you submit a location, JavaScript can show the loading message immediately. Then it waits for the API reply, picks out the fields the page needs, and draws the forecast. A quick connection can hide how briefly the message appeared. In Chrome, open **DevTools → Network**, choose a slower setting in the throttling menu, and try a search. Watch for the loading message first and the forecast or error second. Restore **No throttling** when finished. Odin’s optional icons introduce a separate build idea. A dynamic import lets Webpack see which icon files may be needed, so they can be included in the build.

## How it works

The app sends the location to the Visual Crossing Timeline Weather API. The first `await` waits for the HTTP reply so the app can check whether it succeeded. The second `await` reads the JSON body and turns it into a JavaScript object.

`toForecast()` keeps the parts the page needs, including the matched location, current conditions, and the first three daily forecasts. The app keeps the original Fahrenheit readings in memory. Switching to Celsius converts those stored readings and redraws the forecast. For example, 68°F becomes 20°C without sending another weather request.

| File | What it does |
| --- | --- |
| `src/index.html` | Defines the search form, status message, unit toggle, and forecast section. |
| `src/index.js` | Fetches the weather, prepares the forecast, converts temperatures, and updates the page. |
| `src/styles.css` | Styles the card, navy background, and weather-based accent. |
| `webpack.config.js` | Connects the source files, watches for saved edits, and builds the site into `dist/`. |

## Run locally

This project was created from the [Odin Webpack Starter](https://github.com/Gregwrightbjj/odin-webpack-starter). The starter supplied the local preview and production build this browser app uses, along with ESLint and Prettier. Clone the existing Weather App repo when you want to run this project.

From the folder containing `package.json`, run:

```bash
# Install the tools recorded in package-lock.json. Expect node_modules/.
npm ci

# Start the preview and open the printed URL. Expect the navy Weather App
# page with a search box. Leave this terminal running.
npm run dev
```

**What these commands do.** npm installs the versions recorded in the lockfile into node_modules. Webpack starts the local development preview.

Open the local address Webpack prints. **Weather App** should appear on a white card against a navy background. Weather data is requested when you search.

### Troubleshoot the preview

Webpack checks for file changes every second during development. This helps WSL notice saves on the Windows drive under `/mnt/c`. After editing `webpack.config.js`, stop the running preview with **Ctrl+C** and start it again so it reads the updated config.

If the terminal recompiles but Chrome shows an overlay with `chrome-extension://` in the error, a browser extension may be involved. Open the same localhost URL in Incognito with the extension off. Poper Blocker caused this error during development and the Incognito preview worked better.

**Follow one example.** Use `68°F` as a sample to follow the unit switch. After a successful search, JavaScript has the original Fahrenheit value saved. Pressing Celsius subtracts `32`, then multiplies by `5/9`, so `68°F` becomes `20°C`. Only the way the temperature is displayed changes. The app can do that with the forecast it already has.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| You see **Enter a city or ZIP code first.** | The app needs a location before it can make a request. | Enter `20772` and confirm the status changes to a lookup message. |
| The preview opens but a search gives an HTTP error. | The page ran and the weather service returned an error response. | Read the status code in the message. Try the known Boston example from the guide to see whether the problem also happens with a known location. |
| npm says `Missing script: "dev"` before the preview opens. | npm stopped while looking up the shortcut. The weather API has not been called. | Check the project folder and its saved scripts. [Webpack starter troubleshooting](https://github.com/Gregwrightbjj/odin-webpack-starter#troubleshooting) |

**How to read it.** Watch the status message after one search. It tells you whether the app accepted the input, is waiting for the API, or has an HTTP error.

## Check and build

```bash
# Check JavaScript with ESLint.
npm run lint

# Check formatting with Prettier. Expect all matched files to pass.
npm run format:check

# Build the publishable site. Expect a successful compile and a listing
# for dist/index.html.
npm run build && ls -l -- dist/index.html
```

**What these commands do.** Webpack builds the browser-ready files in dist and the file listing checks that dist/index.html exists. ESLint checks the JavaScript and reports the file and line for any rule violations. Prettier checks the formatting and lists files that need changes.

The dev server can serve an in-memory build. The production build writes actual HTML, JavaScript, and CSS files into `dist/`.

Weather data provided by [Visual Crossing Weather](https://www.visualcrossing.com/).

## What you just did

You turned a city or ZIP code into a forecast by keeping the few fields the page needs from the weather reply. Switching `68°F` to `20°C` uses the saved temperature and redraws the page. The Network panel lets you see the difference between fetching a forecast and changing how it’s displayed.
