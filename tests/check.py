from pathlib import Path
import sys

root = Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")
css = (root / "styles.css").read_text(encoding="utf-8")
js = (root / "script.js").read_text(encoding="utf-8")

checks = [
    ("title", "Workflows vs Agents" in html),
    ("fixed workflow section", "Fixed workflows" in html),
    ("AI agent section", "AI agents" in html),
    ("invoice example", "Monthly invoice processing" in html),
    ("support example", "Complex customer support resolution" in html),
    ("security example", "Security alert triage" in html),
    ("recommendations", "A practical choice framework" in html),
    ("comparison table", "<table>" in html),
    ("responsive styles", "@media (max-width: 820px)" in css),
    ("mobile styles", "@media (max-width: 560px)" in css),
    ("print styles", "@media print" in css),
    ("navigation behavior", "aria-expanded" in js),
    ("linked stylesheet", 'href="styles.css"' in html),
    ("linked script", 'src="script.js"' in html),
]

failed = False
for name, passed in checks:
    print(f"{'PASS' if passed else 'FAIL'} {name}")
    failed = failed or not passed

if failed:
    print(f"\n{sum(not passed for _, passed in checks)} check(s) failed.")
    sys.exit(1)

print(f"\nAll {len(checks)} checks passed.")
