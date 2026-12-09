# SkillTrack – Smart Learning & Task Management Dashboard

A responsive, browser-based dashboard for organizing learning goals, managing tasks, and tracking completion progress. Built with HTML5, CSS3, and vanilla JavaScript.

## Features

- Add tasks with a category (Learning, Project, Practice, or Personal).
- Mark tasks as complete and delete tasks.
- Filter tasks by all, active, and completed status.
- Dashboard statistics and a live completion percentage.
- Persistent task data using browser LocalStorage.
- Responsive layout for desktop, tablet, and mobile screens.
- Accessible labels and safe text rendering for user-entered task titles.

## Tech stack

- HTML5 for semantic page structure.
- CSS3 for responsive styling and dashboard layout.
- JavaScript (ES modules) for DOM updates, events, filtering, and progress calculations.
- LocalStorage for browser-side persistence.
- Node.js built-in test runner for unit tests.

## Run locally

No build tools or backend are required.

1. Clone this repository:
   `git clone https://github.com/Syedhanifpasha/SkillTrack-Learning-Dashboard.git`
2. Open the project folder.
3. Start a local static server, for example:
   `npx serve .`
4. Open the local URL shown by the server.

You can also open `index.html` directly in a modern browser; a local server is recommended for ES module support.

## Run tests

Requires Node.js 18 or later.

```bash
npm test
```

## Data and privacy

Tasks are stored only in the browser's LocalStorage on the device and browser being used. This project does not include a server, user accounts, cloud synchronization, or a shared database. Clearing browser site data will remove saved tasks.

## Project structure

```
.
├── index.html
├── styles.css
├── app.js
├── package.json
├── tests/
│   └── app.test.js
└── README.md
```

## Future improvements

- Edit existing tasks and add due dates.
- Add dedicated learning-goal milestones.
- Add export/import of task data.
- Add optional backend authentication and cloud synchronization.

## License

This project is available for educational and portfolio use.
