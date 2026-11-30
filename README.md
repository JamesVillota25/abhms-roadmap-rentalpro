# ABHMS v2.0 — Project Control Center

Interactive development roadmap and workflow tracker. This is the **development control center**, not the rental management application itself.

## Live Demo

**Access the hosted application here:**

[Open ABHMS Roadmap – Live Demo](https://jamesvillota25.github.io/abhms-roadmap-rentalpro/)

## Structure

```
abhms-roadmap/
├── css/
│   └── style.css  # Design system
├── js/
│   ├── data.js    # Project data (phases, tasks, workflows)
│   └── app.js     # Application logic
├── index.html     # Entry point
└── README.md
```

## Running

Open `index.html` in any modern browser. No build step, no server required.

## Updating Progress

- **Mark complete:** Click the checkbox on any task in Master Roadmap.
- **Edit details:** Click the task title or the `⋯` icon to expand the details panel.
- **Filter:** Use the status, classification, priority, and search filters.
- **Progress auto-calculates** at the task, milestone, phase, and overall levels.

## Data Persistence

All progress is stored in your browser's `localStorage`. It is **not synced** across devices or users.

- **Export JSON:** Download button in the sidebar footer.
- **Import JSON:** Upload button restores a previous export.
- **Reset:** Clears all progress and restores defaults.

## Project Phases

| Phase | Focus |
|-------|-------|
| P0 | Discovery, Requirements & UI/UX Design |
| P1 | System Architecture & Database Design |
| P2 | Development Environment & Engineering Foundation |
| P3 | Core Platform, Authentication & Interface Foundation |
| P4 | Property, Applicant, Reservation & Lease Operations |
| P5 | Billing, Payments & Financial Management |
| P6 | Tenant Services, Documents & Communication |
| P7 | System Integration & Quality Assurance |
| P8 | Production Deployment & Launch |
| P9 | Operations, Maintenance & Future Development (ongoing) |

## Classification Legend

- **CONFIRMED** — Explicitly established requirement
- **PROPOSED** — Recommended but not formally approved
- **TBD** — Requires a decision or further information

## Technology

- HTML5, CSS3, Vanilla JavaScript
- Lucide icons (CDN)
- Mermaid diagrams (CDN)
- Browser localStorage
