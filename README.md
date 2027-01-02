# Devora – Your Devices, All in One Place

**Devora** is a consumer-first, brand-independent device ownership and repair intelligence platform. It aims to help people manage their electronic devices, keep track of warranties and documents, understand common device issues, and maintain repair records — all in one place.

## The Problem

Owning electronic devices comes with responsibilities that are often difficult to manage. Purchase invoices get misplaced, warranty expiry dates are forgotten, and users may not know what to do when a device develops a problem.

Repair information is also scattered across different service centres, making it difficult to maintain a proper record of a device's service history.

Devora aims to bring these activities together in one platform, giving users a more organised way to manage their devices throughout their ownership journey.

## Target Users

Devora is designed primarily for:

- **Device Owners:** People who own smartphones, laptops, tablets and other electronic devices and want to manage their device information, warranties and repair history.
- **Repair Providers:** Individual technicians and repair shops who may want to make their services discoverable to device owners.

## Core Features

1. **Digital Device Passport:** Register and manage multiple electronic devices, including their purchase details and important device information.
2. **Warranty and Document Management:** Keep invoices and warranty documents organised and track warranty expiry dates.
3. **AI-Assisted Troubleshooting:** Describe a device issue and receive possible causes and safe preliminary troubleshooting suggestions.
4. **Repair History:** Maintain a chronological record of repairs and service details, including repairs performed outside the platform.
5. **Repair Provider Discovery:** Explore repair providers and available service information to make more informed repair decisions.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend (planned) | Node.js, Express.js |
| Database (planned) | PostgreSQL |
| ORM (planned) | Prisma |
| Authentication (planned) | JWT, bcrypt |
| AI Integration (planned) | Google Gemini API |
| Version Control | Git and GitHub |

*The backend, database, authentication and AI integrations are part of the planned architecture and are not yet implemented.*

## Current Development Status

The project is currently in its frontend development stage.

### What works today

- Responsive landing page.
- Owner and technician login page layouts.
- Signup page layouts for device owners, individual technicians and repair shops.
- Device owner dashboard UI.
- My Devices page UI.
- Reusable frontend components such as Navbar, Hero, Card and Footer.
- Shared owner dashboard layout components, including sidebar, topbar and mobile navigation.

### Still in development

- Backend APIs and database integration.
- Functional user authentication.
- Device registration and data management.
- Warranty tracking and reminder functionality.
- AI-assisted troubleshooting integration.
- Repair history management and provider discovery functionality.

The current frontend uses placeholder data in some sections. The presence of a page or interface does not mean its backend functionality is already available.

## Getting Started

To run the current frontend locally, follow the instructions in the [Frontend README](./frontend/README.md).

## Project Vision

Devora aims to make device ownership simpler and more organised by bringing device information, warranty management, troubleshooting assistance and repair history into one accessible platform.
