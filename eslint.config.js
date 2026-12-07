// @eslint/js supplies recommended rules like "flag undefined names."
import js from "@eslint/js";

// globals supplies lists of names that already exist in environments
// such as the browser. Think document, localStorage, and FormData.
import globals from "globals";

// defineConfig is ESLint's helper for declaring which rules apply where.
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        // Only apply this browser setup to .js files inside src/.
        // webpack.config.js is outside src/ because it runs in Node.
        files: ["src/**/*.js"],

        // Use the recommended rules for those files.
        extends: [js.configs.recommended],

        languageOptions: {
            // ESLint now knows document comes from the browser.
            // It can still warn you if you accidentally type documEnt.
            globals: globals.browser,
        },
    },
]);