// node:path is Node.js's built-in toolkit for working with file paths.
// This import gives us the local name "path" so we can call path.resolve().
// It comes with Node, so there's no separate npm package to install.
import path from "node:path";

// Webpack calls this function and passes in command-line options.
// npm run dev passes development. npm run build passes production.
// _environment is an argument Webpack supplies that this starter doesn't use.
export default (_environment, { mode = "development" }) => ({
    mode,

    // Start at the HTML file. Webpack reads its script tag, then follows
    // the imports in index.js to find the stylesheet and any other modules.
    entry: "./src/index.html",

    output: {
        // import.meta.dirname is the folder containing this config file.
        // resolve() calculates the full address of dist/ inside that folder.
        // Webpack creates the folder when it writes the production build.
        path: path.resolve(import.meta.dirname, "dist"),

        // Write the generated JavaScript in the module format the page loads.
        module: true,

        // Clear old generated files before writing a new build.
        // The files you edit live in src/, outside the output folder.
        clean: true,
    },

    // Make errors easier to trace back to the original files during development.
    devtool: mode === "development" ? "eval-source-map" : false,

    // Polling checks for saved edits every second, even if WSL misses
    // a file-change notification from a project on the Windows drive.
    // Skip installed packages to keep these checks focused on project files.
    watchOptions: {
        poll: mode === "development" ? 1000 : false,
        ignored: /node_modules/,
    },

    devServer: {
        // The dev server uses the polling interval above to watch the HTML
        // and reload the page when the markup changes.
        watchFiles: ["./src/index.html"],
    },
});
