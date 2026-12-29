# Devora – Product Requirements Document

**Project Type:** AI-Assisted Full-Stack Web Application  
**Project Duration:** 10 Weeks  
**Status:** Planning and Initial Setup

## 1. About the Project

Devora is a platform designed to make managing electronic devices easier. It provides users with a single place to keep their device details, purchase invoices, warranty information, and repair history.

The platform also includes an AI-powered repair assistant that helps users understand common device problems, explore possible causes, and get an idea of what they should check before visiting a repair technician.

The main idea behind Devora is to make device ownership and maintenance simpler, more organised, and less confusing.

## 2. Problem Statement

People often own multiple electronic devices, but managing their information can become difficult over time. Purchase invoices and warranty documents get lost, expiry dates are forgotten, and users may not know what is wrong with their devices when a problem occurs.

Finding a reliable repair shop can also be challenging, while repair records from different service centres are rarely maintained in one place.

Devora aims to bring these scattered details together and help users make better decisions when maintaining or repairing their devices.

## 3. Target Users

Devora is mainly intended for smartphone, laptop, tablet, and other electronic device owners who want to manage their devices more conveniently. It can be especially useful for people who struggle to keep track of warranty documents, understand technical issues, or maintain repair records across different service centres.

## 4. Core Features

### 4.1 Digital Device Passport

Users can register multiple devices under a single account and maintain their basic information, purchase details, and ownership records. Each device will have its own page where users can access its documents, warranty information, and repair history.

### 4.2 Warranty and Document Manager

Users can upload purchase invoices and warranty documents, record warranty periods, and check whether a device is currently covered. The system will also generate reminders when a warranty is approaching its expiry date.

### 4.3 AI Repair Assistant

Users can describe the problem they are facing with a device and receive AI-generated suggestions about possible causes and safe preliminary troubleshooting steps. The assistant will also help prepare a repair summary that users can refer to when visiting a technician.

### 4.4 Repair History and Provider Discovery

Users can explore available repair providers and maintain a record of repairs performed at different service centres, including repairs completed outside Devora. This will help them keep track of past issues, services performed, and repair expenses.

## 5. AI Integration

Devora will use the Google Gemini API to provide conversational troubleshooting and non-diagnostic repair assistance.

The AI assistant will consider the user's description of the problem and relevant device details to suggest possible causes, basic checks, and next steps.

Since AI cannot reliably confirm every hardware or software fault, its responses will be presented as guidance rather than a definite diagnosis. Users will be encouraged to consult a professional technician whenever necessary.

## 6. Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT, bcrypt |
| AI Integration | Google Gemini API |
| Deployment | Vercel, Render |

## 7. Development Scope

The initial version will focus on user authentication, device management, document storage, warranty tracking, AI-assisted troubleshooting, repair history, and a basic provider directory.

Advanced features such as online repair booking, payment integration, manufacturer warranty verification, and a dedicated repair-provider portal may be considered in future versions.

## 8. Expected Outcome

By the end of development, Devora aims to provide a working full-stack application where users can manage their devices, organise important documents, track warranties, understand common technical problems with AI assistance, and maintain their repair history through a single platform.

The project will also provide practical experience in frontend and backend development, database design, API integration, authentication, and deployment.

---

*This document describes the initial project scope and may be updated as development progresses.*