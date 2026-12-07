// styles.css is beside this JavaScript file.
// Webpack sees the import and includes the CSS in the browser build.
// We want the stylesheet to take effect, so we don't assign it to a variable.
import "./styles.css";

// #status means "find the element whose id is status".
// That's the paragraph from index.html.
const status = document.querySelector("#status");

// Replace the paragraph's text. Seeing this message proves the script ran.
status.textContent = "JavaScript is running.";
