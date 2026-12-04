# Momentum Backend

Backend for **Momentum**, a habit-tracking application built with Node.js and Convex.

## Tech Stack

- Node.js
- JavaScript / TypeScript
- Convex (database and backend functions)
- Git and GitHub

## Prerequisites

Before getting started, install:

- [Node.js](https://nodejs.org/) (LTS version)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- A Convex account: https://www.convex.dev/

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Momentum-dev/Momentum-backend.git
   ```

2. Open the project folder:

   ```bash
   cd Momentum-backend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

## Connect to Convex

1. Sign in to your Convex account.
2. Run:

   ```bash
   npx convex dev
   ```

3. Follow the prompts to connect to the shared Momentum Convex project or configure the development deployment.
4. Keep the command running while developing with Convex.

**Important:** Each team member must have access to the shared Convex project. Do not create separate production projects for individual team members.

## Environment Variables

Convex CLI creates a local `.env.local` file containing deployment configuration.

- Never commit `.env.local`.
- Never share private deployment credentials.
- Do not upload environment files to GitHub.
- Use `.env.example` only for documenting required variable names without secret values.

## Development

Start the Convex development environment:

```bash
npx convex dev
```

Convex watches the backend functions and updates the development deployment when changes are made.

## Project Structure

```text
Momentum-backend/
├── convex/
│   ├── _generated/
│   ├── README.md
│   └── tsconfig.json
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── utils/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Some existing `src/` files are placeholders. Backend features will be implemented after the team agrees on the database structure and responsibilities.

## Team Development

- Agree on the database schema and function contracts before implementation.
- Coordinate changes through Git branches and pull requests.
- Do not commit `.env.local` or other secrets.
- Test changes before merging into `main`.

## Project Requirements

Momentum's core features:

- User registration, login, and logout.
- Habit creation and management.
- Daily check-ins and streak tracking.
- Weekly progress reports.
- Reminders, snooze, and quiet hours.

Stretch features will be considered after the core requirements are complete.