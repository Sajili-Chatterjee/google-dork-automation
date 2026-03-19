# Google Dork Automation Scanner

> A browser-based cybersecurity reconnaissance tool that automates Google dorking against a target domain using curated queries sourced from the **Google Hacking Database (GHDB)**.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Data Pipeline: GHDB → JSON](#data-pipeline-ghdb--json)
- [Usage](#usage)
- [Dork Categories](#dork-categories)
- [Export](#export)
- [Disclaimer](#disclaimer)
- [License](#license)

---

## Overview

Google Dork Automation Scanner is a frontend web application that streamlines passive OSINT reconnaissance by generating and launching targeted Google dork queries against a user-supplied domain. It ingests a structured version of the GHDB (`ghdb.xml`), converts it to a queryable JSON dataset, and presents categorised search links through a clean, dark-themed UI.

This project was developed as a **cybersecurity mini project (March 2026)** to demonstrate the practical application of Google dorking techniques in ethical hacking and penetration testing workflows.

---

## Features

- **Domain-scoped scanning** — automatically appends `site:<target>` to every dork query
- **Category filtering** — isolate dorks by vulnerability type (admin panels, login pages, backup files, etc.)
- **Animated progress bar** — visual feedback during scan execution
- **Direct Google Search links** — each result opens the dork query in Google with one click
- **CSV export** — download all generated dork results for offline analysis or reporting
- **GHDB integration** — dork database sourced from the canonical Google Hacking Database XML feed

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI | HTML5, CSS3, Bootstrap 5.3 |
| Logic | Vanilla JavaScript (ES6+) |
| Data | JSON (converted from GHDB XML) |
| Build Utility | Node.js + `xml2js` |

---

## Project Structure

```
google-dork-automation/
├── index.html          # Main application UI
├── script.js           # Core scan logic, DOM manipulation, CSV export
├── style.css           # Custom dark-theme styles
├── convert_dorks.js    # Node.js utility: parses ghdb.xml → dorks.json
├── ghdb.xml            # Raw Google Hacking Database (XML format)
├── dorks.json          # Processed dork database consumed by the frontend
├── package.json        # Node.js project manifest
└── package-lock.json   # Dependency lockfile
```

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge)
- [Node.js](https://nodejs.org/) v14+ *(only required to regenerate `dorks.json` from a fresh `ghdb.xml`)*

### Installation

```bash
# Clone the repository
git clone https://github.com/Sajili-Chatterjee/google-dork-automation.git
cd google-dork-automation

# Install Node.js dependencies (needed only for the XML conversion step)
npm install
```

### Running the App

No build step or server is required for normal use. Simply open `index.html` in your browser:

```bash
# macOS / Linux
open index.html

# Windows
start index.html
```

Alternatively, serve it locally with any static file server to avoid browser CORS restrictions on `fetch`:

```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## Data Pipeline: GHDB → JSON

The `ghdb.xml` file contains the raw GHDB entries. The `convert_dorks.js` script parses this XML and outputs a structured `dorks.json` that the frontend can consume directly.

Run the conversion whenever you update `ghdb.xml` with a newer GHDB snapshot:

```bash
node convert_dorks.js
```

This will overwrite `dorks.json` with the freshly parsed dork entries, preserving category metadata.

---

## Usage

1. Open the app in your browser.
2. Enter a **target domain** in the input field (e.g., `example.com`).
3. Select a **vulnerability category** from the dropdown, or leave it on *All Vulnerabilities*.
4. Click **Start Scan**.
5. Watch the progress bar fill as dork queries are generated.
6. Each row in the results table contains the dork query string and a **Google Search** link — clicking it opens the pre-formed search directly in Google.
7. Use **Export Results** to save all generated queries as a `.csv` file.

---

## Dork Categories

| Category | Description |
|---|---|
| All Vulnerabilities | Runs the full dork dataset against the target |
| Sensitive Files | Targets exposed documents, keys, and config files |
| Admin Panels | Locates admin and management interfaces |
| Login Pages | Finds publicly indexed authentication pages |
| Backup Files | Detects exposed backup archives (`.bak`, `.zip`, `.sql`, etc.) |
| Database Files | Searches for accessible database dumps and files |

---

## Export

Clicking **Export Results** generates a `dork_results.csv` file containing all queried dork strings and their corresponding Google Search URLs. This file can be imported into reporting tools such as Excel, LibreOffice, or any OSINT workflow platform.

---

## Disclaimer

> **This tool is intended strictly for educational purposes and authorised security testing.**
>
> Running Google dork queries against domains you do not own or have explicit written permission to test may violate the target's terms of service, your jurisdiction's computer misuse laws, and Google's Terms of Service. The author assumes no liability for misuse of this tool. Always obtain proper authorisation before conducting any reconnaissance or penetration testing activity.

---

## License

This project is licensed under the **ISC License**. See [LICENSE](LICENSE) for details.

---

*Cybersecurity Mini Project — March 2026 · [Sajili-Chatterjee](https://github.com/Sajili-Chatterjee)*
