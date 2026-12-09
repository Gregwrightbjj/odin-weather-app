# Odin Webpack Starter

A reusable browser project with Webpack, ESLint, and Prettier configured. The sample page shows **Odin Webpack Starter** and **JavaScript is running.** on a white card with a blue background. Use it to check that the HTML, JavaScript, and CSS are connected before replacing the sample with your own app.

## Quick navigation

- [Create a project from this template](#create-a-project-from-this-template)
- [Run the local preview](#run-the-local-preview)
- [Live reload in WSL](#live-reload-in-wsl)
- [Check JavaScript with ESLint](#check-javascript-with-eslint)
- [Run Prettier](#run-prettier)
- [Build the production files](#build-the-production-files)
- [Know what goes where](#know-what-goes-where)
- [Troubleshooting](#troubleshooting)

## Create a project from this template

1. On this GitHub repository, choose **Use this template → Create a new repository**. Give your app its own repo name.
2. In the new repo, open **Code → SSH** and copy its clone URL. Clone that URL in Ubuntu WSL, then enter the new project folder.
3. Run the setup below in the folder containing `package.json`. If you already have a clone, start here.

```bash
# Check the project folder and GitHub destination before installing anything.
pwd
git remote -v

# Check the Node version in this WSL terminal.
node --version

# Install the exact tools listed in package-lock.json into node_modules/.
npm ci

# Read back the four shortcuts that came with the template.
npm pkg get scripts.dev scripts.build scripts.lint scripts.format:check
```

For the tool versions in this lockfile, use **Node v22.15.0 or newer within Node 22**, or **Node v24 or newer**. The template provides the npm commands, config files, and sample page. `npm ci` downloads the packages those commands run. When sharing changes to dependencies, commit the updated `package.json` and `package-lock.json` together. [GitHub template repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

## Run the local preview

```bash
# Start the Webpack development server. Keep this terminal open while editing.
npm run dev
```

Open the address Webpack prints, usually [http://localhost:8080/](http://localhost:8080/). Look for the title, **JavaScript is running.**, and the blue background. Those are your checks that HTML loaded, the script ran, and the CSS was applied. Saving a source file triggers an update. Use **Ctrl+C** in the terminal running Webpack when you want to stop it.

## Live reload in WSL

If refreshing still shows the old page, check whether Webpack compiles again after a save. WSL can miss file-change notifications for projects on the Windows drive under `/mnt/c`. Polling checks for saved changes every second. The settings are in [`webpack.config.js`](webpack.config.js). `watchOptions.poll` sets the one-second interval in development, `ignored` skips installed packages, and `devServer.watchFiles` watches the HTML for browser reloads.

After updating the config, stop the running server once with **Ctrl+C**. Then start it again in Ubuntu WSL.

```bash
# Enter this project's repository.
cd /mnt/c/Users/lilti/Full_Stack/repos/odin-weather-app

# Start the development preview with polling enabled.
npm run dev
```

Open the address Webpack prints. Change the `Weather App` heading in `src/index.html` and save. Look for a successful rebuild in the terminal and the new heading in Chrome. Restore the original heading and save again. If the terminal compiled and manual refresh shows the edit, check the browser’s reload connection separately.

**Red overlay on every reload?** The reported `chrome-extension://…/injectScript.js` error came from **Poper Blocker** trying to assign to the read-only `window.open` property. The extension runs again on a reload. Test the same URL in Incognito with the extension off. In your regular window, open `chrome://extensions/` and temporarily switch off Poper Blocker, then reload to verify. If you see another extension error, enable **Developer mode** and match the ID in the new stack trace to the extension’s card. [Poper Blocker listing](https://chromewebstore.google.com/detail/pop-up-blocker-for-chrome/bkkbcggnhapdmkeljlodobbkopceiche) · [Chrome extension settings](https://support.google.com/chrome/answer/2664769) · [Exact config, one-session test, and troubleshooting](https://github.com/Gregwrightbjj/Full_Stack/blob/main/JAVASCRIPT_CHEAT_SHEET.md#fix-stale-webpack-previews-and-live-reload-in-wsl)

## Check JavaScript with ESLint

```bash
# Check JavaScript under src/ using the rules in eslint.config.js.
npm run lint
```

Success may be quiet after npm prints `eslint src/`. If you see a report, look at the filename, line, and rule name. For example, misspelling a variable can trigger `no-undef`. The config tells ESLint that the JavaScript in `src/` runs in a browser, where names such as `document` are already available. The VS Code ESLint extension is optional and can show the project's lint reports in the editor. [ESLint CLI](https://eslint.org/docs/latest/use/command-line-interface)

## Run Prettier

Prettier standardizes the layout of your code, such as indentation and line breaks. This project’s `.prettierrc` contains `{}`, which uses Prettier’s defaults. Run these commands from the project root after `npm ci`.

```bash
# Check formatting across src/. This reports differences without editing files.
npm run format:check

# Format just one file and save the changes to it.
npx prettier src/index.js --write

# Or format all supported source files under src/, including HTML, JS, and CSS.
npx prettier src/ --write

# Read the edits before committing, then verify the source passes.
git diff -- src/
npm run format:check
```

Choose the one-file or whole-folder command based on what you want to fix. A failed check lists the files Prettier would change. A passing check prints that all matched files use Prettier code style. Prettier can clean up a messy line while leaving a misspelled variable in place. Use `npm run lint` for the JavaScript rule check.

**Run Prettier inside VS Code.** In your **WSL: Ubuntu** window, open **View → Extensions**, search for `@id:esbenp.prettier-vscode`, and install **Prettier - Code formatter** if needed. With a source file open, use **Ctrl+Shift+P → Format Document With… → Prettier**. Save, and run `npm run format:check` in the terminal to check all of `src/`. The extension gives you the editor command. The project already has its own package version and config for the shared terminal check. [Prettier CLI](https://prettier.io/docs/cli) · [Prettier editor integration](https://prettier.io/docs/editors)

## Build the production files

```bash
# Write the production HTML, JavaScript, and CSS into dist/.
# Run ls only if Webpack reports a successful build.
npm run build && ls -l dist/index.html
```

Development preview output can stay in memory. The build writes actual files you can serve or publish. Edit the source in `src/`, then build again to update `dist/`.

To see the production files locally, use a second WSL terminal and run:

```bash
# Serve only the built folder on local port 8000. Requires Python 3.
python3 -m http.server --bind 127.0.0.1 --directory dist 8000
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) and look for the same title, JavaScript message, and blue background. Press **Ctrl+C** to stop the server.

## Know what goes where

| File or folder              | What it does                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| `src/index.html`            | Provides the page structure and loads the JavaScript entry with a module script tag.       |
| `src/index.js`              | Imports the CSS and changes the status text when JavaScript runs.                          |
| `src/styles.css`            | Sets the card layout and colors.                                                           |
| `webpack.config.js`         | Starts at the HTML entry, follows its imports, and writes the production build to `dist/`. |
| `eslint.config.js`          | Applies the recommended JavaScript rules and recognizes browser names in `src/`.           |
| `.prettierrc`               | Chooses the project's formatting settings. An empty object uses defaults.                  |
| `package.json`              | Lists the dev dependencies and names the npm shortcuts.                                    |
| `package-lock.json`         | Records the exact package versions npm should restore.                                     |
| `node_modules/` and `dist/` | Hold installed packages and generated files. Git ignores these folders.                    |

## Troubleshooting

| What you see                                                       | What to check                                                                                                               |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| **Missing script**                                                 | Run `pwd` and `npm pkg get scripts`. npm looks up the command in the current project’s `package.json`.                      |
| A tool command is missing after cloning                            | Run `npm ci` from the new project's root and check its output for errors.                                                   |
| Prettier lists files                                               | Use `npx prettier src/ --write` to format them, review `git diff -- src/`, and rerun the check.                             |
| The page says **Waiting for JavaScript…**                          | Check the browser Console and Webpack terminal. The script tag should point to `./index.js` from `src/index.html`.          |
| The title and JavaScript message show, but the page has no styling | Check that `src/index.js` imports `./styles.css` and that the file is saved beside it.                                      |
| `dist/index.html` is missing                                       | Run `npm run build` and read the first build error. The dev preview can work before any files have been written to `dist/`. |
