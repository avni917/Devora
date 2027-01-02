# Devora – Frontend

This folder contains the frontend of **Devora**, a device ownership and repair intelligence platform. The frontend is being developed to provide a simple, responsive and organised experience for device owners and repair providers.

## Tech Stack

- **Next.js 16** – React framework and application structure.
- **React 19** – Building reusable and interactive UI components.
- **TypeScript** – Type-safe development.
- **Tailwind CSS 4** – Styling and responsive layouts.
- **Git and GitHub** – Version control.

## Features and Pages

The current frontend includes the following UI pages:

### 1. Landing Page
- Introduction to Devora and the problem it addresses.
- Overview of the platform's features.
- Explanation of how the platform is intended to work.
- Navigation to login and signup pages.

### 2. Authentication UI
- Device owner login.
- Technician login.
- Device owner signup.
- Individual technician signup.
- Repair shop signup.

### 3. Device Owner Dashboard
- Overview of the owner's devices.
- Device status and attention sections.
- Recent activity section.
- Shared navigation and layout.

### 4. My Devices
- Displays the owner's registered device cards.
- Provides a structured interface for managing device information.

**Note:** These are currently frontend UI implementations. Backend authentication, persistent device data and other connected functionality are still under development.

## Reusable Components

The frontend uses reusable components to keep the interface consistent and make future updates easier.

| Component | Purpose |
|---|---|
| Navbar | Main website navigation |
| Hero | Landing page introduction section |
| Card | Reusable content and information cards |
| Footer | Website footer |
| OwnerSidebar | Navigation for the owner dashboard |
| OwnerTopbar | Dashboard header |
| OwnerMobileNav | Navigation for smaller screens |
| OwnerLayout | Shared layout for owner pages |
| AIAssistant | Floating AI assistant interface |
| PasswordInput | Password field with visibility toggle |

## Project Structure

```text
frontend/
├── app/
│   ├── dashboard/
│   ├── devices/
│   ├── login/
│   ├── signup/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ...
├── public/
│   └── images/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS version recommended)
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/avni917/Devora.git
```

2. Move into the frontend directory:

```bash
cd Devora/frontend
```

3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application in your browser:

```text
http://localhost:3000
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint checks |

## Development Status

The frontend currently contains the landing page, authentication UI, device owner dashboard and My Devices page. Responsive layouts and shared components have also been implemented.

Backend integration, database connectivity and functional application workflows will be added as development progresses.

## Repository

[Devora – GitHub Repository](https://github.com/avni917/Devora)
