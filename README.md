# Workflows vs Agents

“When a fixed pipeline beats a free-running agent.”

A professional, responsive design brief comparing fixed workflows and AI agents for business decision-makers and technical teams.

## Features

- Clear definitions of fixed workflows and AI agents
- Decision factors for cost, reliability, speed, scalability, maintainability, control, adaptability, and auditability
- Three realistic business scenarios:
  - Invoice processing
  - Complex e-commerce support
  - Security alert triage
- Recommendation and comparison for every scenario
- Responsive desktop, tablet, and mobile layouts
- Accessible navigation and skip link
- Print-friendly document layout

## Technology stack

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js for the dependency-free verification script

## Project structure

```text
index.html      Main design document
styles.css      Visual system and responsive layout
script.js       Navigation behavior
tests/check.js  Dependency-free structural and content checks
package.json    Run scripts
README.md       Project documentation
```

## Run locally

No dependencies are required.

### Option 1: Open directly

Open `index.html` in a browser.

### Option 2: Serve locally

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then visit the local address printed by the server.

## Test

The preferred verification command is:

```powershell
python tests/check.py
```

The verification script checks required sections, all three examples, responsive and print styles, linked assets, and JavaScript behavior hooks. A Node.js script is also included for systems with Node available:

```powershell
npm test
```

## Content limitations

This project is a design decision brief, not an implementation or benchmark of a specific workflow or agent platform. Cost, reliability, and latency conclusions are qualitative and require measurement against a real system.
