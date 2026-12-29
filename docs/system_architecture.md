# Devora – System Architecture

**Version:** 1.0  
**Status:** Proposed Architecture

## 1. Overview

Devora will be built as a full-stack web application with separate frontend and backend components.

The frontend will provide the interface users interact with, while the backend will handle application logic, authentication, data validation, and communication with external services.

PostgreSQL will store the application's information, private object storage will keep uploaded documents, and the Google Gemini API will provide AI-assisted troubleshooting.

Keeping these components separate will make the application easier to develop, maintain, and expand in the future.

## 2. Architecture Diagram

```mermaid
flowchart TB
    U[User] --> FE[Next.js Frontend]

    FE -->|HTTPS REST API| BE[Express Backend]

    BE --> AUTH[Authentication]
    BE --> LOGIC[Business Logic]
    BE --> DB[(PostgreSQL Database)]
    BE --> STORAGE[Private Document Storage]

    LOGIC --> AI[AI Service Layer]
    AI --> GEMINI[Google Gemini API]

    LOGIC --> REM[Warranty Reminder Scheduler]

    REM --> DB
    REM --> NOTIF[Notification Records]

    NOTIF --> DB
    FE -->|Fetch Notifications| BE
```

## 3. Main Components

### 3.1 Frontend – Next.js and React

The frontend will be responsible for the screens and interactions users see when using Devora.

It will include:

- Registration and login pages.
- User dashboard.
- Device registration and management.
- Warranty and document management.
- AI troubleshooting interface.
- Repair history.
- Repair provider directory.
- In-app notifications.

The frontend will communicate with the backend through REST APIs.

It will not connect directly to the database or contain private API keys. This helps keep user data and application credentials secure.

### 3.2 Backend – Node.js and Express.js

The backend will act as the main processing layer of Devora. Whenever a user performs an action, such as adding a device or requesting AI assistance, the backend will handle the required operations.

Its responsibilities will include:

- Receiving and handling API requests.
- Checking and validating submitted information.
- Managing user authentication and access permissions.
- Running the application's main business logic.
- Communicating with PostgreSQL through Prisma.
- Handling document uploads and authorised file access.
- Sending requests to the Gemini API.
- Managing warranty reminders and notifications.

A possible backend folder structure is:

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── jobs/
│   ├── prisma/
│   └── app.js
│
├── prisma/
│   └── schema.prisma
│
├── .env
├── .env.example
└── package.json
```

This structure is a starting point. Some folders may be introduced gradually as the project grows.

### 3.3 Database – PostgreSQL

PostgreSQL will store the information required to run Devora.

This includes:

- User accounts.
- Registered device details.
- Warranty information.
- Uploaded document metadata.
- AI troubleshooting reports.
- Repair history.
- Repair provider information.
- In-app notifications.

Prisma ORM will be used to interact with the database. It will help manage database queries, relationships, and schema changes through the backend.

### 3.4 AI Integration – Google Gemini API

The AI repair assistant will be accessed through the backend rather than directly from the frontend.

When a user reports a device problem, the backend will collect the relevant information and send it to Gemini in a controlled request.

The process will work as follows:

1. The user selects a device and describes the problem.
2. The frontend sends the device ID and symptom description to the backend.
3. The backend checks whether the selected device belongs to the logged-in user.
4. It prepares a request using the relevant device details and reported symptoms.
5. Gemini generates possible causes and safe preliminary troubleshooting steps.
6. The backend structures and processes the response.
7. The report is saved in the database.
8. The frontend displays the result to the user.

The AI assistant will provide suggestions rather than confirmed diagnoses. Users will be advised to consult a professional technician when a problem requires physical inspection or specialised repair.

### 3.5 Document Storage

Users may upload purchase invoices, warranty cards, and repair-related documents.

These files will be stored in private object storage rather than directly inside PostgreSQL.

The database will keep the information needed to manage each document, such as:

- Document ID.
- Device ID.
- Owner ID.
- File name.
- Storage reference.
- Upload date.
- Document type.

Documents should only be accessible to authorised users. Public file URLs should not be used for private invoices or warranty records.

### 3.6 Warranty Reminder Service

Devora will include a scheduled backend job to check warranty expiry dates and generate reminders.

The proposed workflow is:

1. A user enters a device's warranty details and expiry date.
2. The backend saves the information in PostgreSQL.
3. A scheduled job runs periodically, such as once a day.
4. It checks for warranties approaching their expiry date.
5. It creates notification records for the relevant users.
6. The frontend displays those reminders on the dashboard or notification page.

For the first version, reminders will be shown inside the application. Email notifications can be considered later.

The system should also check whether a reminder has already been generated for the same warranty and reminder period, so users do not receive duplicate notifications.

### 3.7 Important Scheduling Note

A scheduled job running inside the backend may stop working if the hosting platform shuts down or pauses the server.

For the initial development version, a backend scheduler may be sufficient. For a deployed version, we should check whether the hosting platform supports continuously running jobs or use an external scheduled service.

## 4. Application Request Flow

Example: Adding a new device

1. The user fills out the device registration form.
2. The frontend sends a POST request to `/api/devices`.
3. Authentication middleware identifies the logged-in user.
4. Validation middleware checks the submitted information.
5. The device controller passes the request to the device service.
6. Prisma saves the device details in PostgreSQL.
7. The backend sends the newly created device information back to the frontend.
8. The frontend updates the dashboard to show the device.

This flow keeps validation, database access, and business logic inside the backend instead of mixing them into frontend code.

## 5. Security Architecture

Devora will store personal device information and documents, so security needs to be considered from the beginning.

The application should follow these practices:

- Passwords must be securely hashed using bcrypt.
- JWTs must be validated before protected operations are performed.
- Every private device, document, and repair record must be checked against its owner.
- Uploaded files must be checked for allowed file types and size.
- Private documents must require authorised access.
- Database credentials and API keys must be stored in environment variables.
- AI-generated content must be treated as untrusted output.
- Important actions should be logged where appropriate.

## 6. Deployment Architecture

The following platforms are proposed for deployment:

| Component | Proposed Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Managed PostgreSQL |
| Document Storage | Private object storage |
| AI Service | Google Gemini API |

The frontend will communicate with the deployed backend over HTTPS.

The backend will use the appropriate credentials to communicate with PostgreSQL, document storage, and Gemini.

These platforms are proposed choices and may change depending on availability, cost, and project requirements.

## 7. Design Principles

The architecture will follow a few basic principles:

1. Keep frontend and backend responsibilities separate.
2. Keep business logic out of frontend components.
3. Handle database access through the backend.
4. Use reusable APIs and validation wherever possible.
5. Treat AI as an assisting tool rather than a source of verified facts.
6. Keep user data and uploaded documents private.
7. Build the core features first and add more complex functionality gradually.

---

**Note:** This is the initial architecture plan. Some implementation details may change as development progresses.