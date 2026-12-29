const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(root, "script.js"), "utf8");

const checks = [
  ["title", html.includes("Workflows vs Agents")],
  ["fixed workflow section", html.includes("Fixed workflows")],
  ["AI agent section", html.includes("AI agents")],
  ["invoice example", html.includes("Monthly invoice processing")],
  ["support example", html.includes("Complex customer support resolution")],
  ["security example", html.includes("Security alert triage")],
  ["recommendations", html.includes("A practical choice framework")],
  ["comparison table", html.includes("<table>")],
  ["responsive styles", css.includes("@media (max-width: 820px)")],
  ["mobile styles", css.includes("@media (max-width: 560px)")],
  ["print styles", css.includes("@media print")],
  ["navigation behavior", js.includes("aria-expanded")],
  ["linked stylesheet", html.includes('href="styles.css"')],
  ["linked script", html.includes('src="script.js"')]
];

const failed = checks.filter(([, passed]) => !passed);

for (const [name, passed] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"} ${name}`);
}

if (failed.length) {
  console.error(`\n${failed.length} check(s) failed.`);
  process.exit(1);
}

console.log(`\nAll ${checks.length} checks passed.`);
