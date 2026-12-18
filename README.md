# Momentum — Habit Tracker App

Momentum is a mobile habit-tracking and personal growth application designed to help users build consistent habits, monitor their progress, and stay motivated.

Our goal is to make personal growth easier through daily routines, progress tracking, reminders, and meaningful insights.

## Features

- User registration and authentication.
- Create, update, and manage habits.
- Daily habit check-ins.
- Current and best streak tracking.
- Weekly progress reports and success rates.
- Reminder scheduling.
- Reminder snooze and quiet hours.
- Notification history.
- Mobile notifications (push notification integration in progress).

## Technology Stack

### Mobile Application
- React Native
- Expo
- TypeScript
- Expo Router

### Backend
- Convex
- Convex Auth
- TypeScript

### Development Tools
- Node.js
- npm
- Git and GitHub
- Visual Studio Code
- Expo Go

## Prerequisites

Install the following before starting:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Expo account](https://expo.dev/)
- [Convex account](https://www.convex.dev/)

## Installation

Clone the repository:

```bash
git clone https://github.com/Momentum-dev/Momentum-app-project.git
```

Navigate to the project folder:

```bash
cd Momentum-app-project
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create or configure `.env.local` with the required Convex environment variables.

Example:

```env
EXPO_PUBLIC_CONVEX_URL=YOUR_CONVEX_URL
```

Convex CLI also uses its deployment environment variables.

**Important:**
- Never commit `.env.local`.
- Never expose private credentials.
- Do not upload secret environment files to GitHub.

## Running the Application

### 1. Start Convex

Open a terminal in the project root:

```bash
npx convex dev
```

Keep this terminal running.

### 2. Start Expo

Open a second terminal in the project root:

```bash
npx expo start
```

Scan the QR code using Expo Go on your phone.

## TypeScript Check

To check the project for TypeScript errors:

```bash
npx tsc --noEmit
```

## Project Structure

```text
Momentum-app-project/
├── assets/
├── convex/
│   ├── _generated/
│   ├── schema.ts
│   ├── streaks.ts
│   ├── analytics.ts
│   ├── reminders.ts
│   ├── crons.ts
│   └── notificationLogs.ts
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── habits.tsx
│   │   ├── progress.tsx
│   │   ├── reminders.tsx
│   │   └── notifications.tsx
│   ├── components/
│   ├── constants/
│   ├── hooks/
│   └── lib/
├── .env.local
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Team Responsibilities

### Member 1 — Authentication and Users
- User registration.
- User login and authentication.
- User management.

### Member 2 — Habits and Check-ins
- Habit creation and management.
- Daily check-ins.
- Habit completion tracking.

### Member 3 — Streaks, Analytics and Notifications
- Current and best streak calculations.
- Weekly analytics and progress reports.
- Reminder management.
- Snooze and quiet hours.
- Scheduled reminder processing.
- Notification history.

## Project Requirements

Momentum aims to provide:

- Secure user authentication.
- Habit creation and tracking.
- Daily progress monitoring.
- Current and best streaks.
- Weekly analytics.
- Customizable reminders.
- Notification history.
- A simple and accessible mobile experience.

## Development Guidelines

- Coordinate backend changes with the team.
- Keep the shared Convex schema consistent.
- Test changes before committing.
- Do not commit secrets or environment files.
- Use Git branches and pull requests for team collaboration.

## Repository

GitHub: https://github.com/Momentum-dev/Momentum-app-project

---

**Momentum — Small Steps. Consistent Growth.**