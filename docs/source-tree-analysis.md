# Source Tree Analysis

This document provides an annotated overview of the project's directory structure, highlighting critical directories, entry points, key files, and integration points between different parts of the application.

## Project Structure

The project is a **multi-part** application consisting of a `backend` (NestJS/TypeScript) and a `frontend` (Flutter/Dart).

```
project-root/
├── .github/
│   └── workflows/
│       ├── backend-ci.yml  # CI/CD pipeline for the backend
│       └── frontend-ci.yml # CI/CD pipeline for the frontend
├── backend/                # NestJS/TypeScript Backend (Part: backend)
│   ├── src/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts  # API Endpoints for authentication
│   │   │   └── auth.service.ts     # Business logic for authentication
│   │   ├── entities/
│   │   │   └── user.entity.ts      # Data model for users
│   │   └── main.ts                 # Backend application entry point
│   └── package.json                # Backend dependencies and scripts
├── docs/                   # Project documentation
│   ├── github_issues.md    # Documentation related to GitHub issues
│   └── sprints/
│       └── diario_desenvolvimento.md # Sprint development log
├── frontend/               # Flutter/Dart Frontend (Part: frontend)
│   ├── lib/
│   │   ├── main.dart               # Frontend application entry point
│   │   ├── providers/
│   │   │   └── auth_provider.dart  # State management and authentication logic
│   │   └── screens/
│   │       └── login_screen.dart   # UI component for login screen
│   └── pubspec.yaml                # Frontend dependencies and configuration
└── README.md               # Project overview
```

## Annotations

### Backend Part
*   **Purpose:** Provides the API services for the frontend application.
*   **Critical Directories:**
    *   `backend/src/auth/`: Contains authentication-related controllers and services.
    *   `backend/src/entities/`: Defines the database entities/models.
*   **Entry Points:**
    *   `backend/src/main.ts`: The main entry point for the NestJS application.
*   **Key Files:**
    *   `backend/package.json`: Lists backend dependencies and scripts.
    *   `backend/src/auth/auth.controller.ts`: Defines API routes.
    *   `backend/src/auth/auth.service.ts`: Contains core authentication logic.
    *   `backend/src/entities/user.entity.ts`: Defines the User database entity.
*   **Integration Points:**
    *   `backend/.github/workflows/backend-ci.yml`: CI/CD pipeline for backend deployment.

### Frontend Part
*   **Purpose:** User interface for the application, consuming services from the backend.
*   **Critical Directories:**
    *   `frontend/lib/providers/`: Contains state management logic.
    *   `frontend/lib/screens/`: Contains UI screens/pages.
*   **Entry Points:**
    *   `frontend/lib/main.dart`: The main entry point for the Flutter application.
*   **Key Files:**
    *   `frontend/pubspec.yaml`: Lists frontend dependencies and configuration.
    *   `frontend/lib/providers/auth_provider.dart`: Handles authentication state and logic.
    *   `frontend/lib/screens/login_screen.dart`: The login UI component.
*   **Integration Points:**
    *   `frontend/.github/workflows/frontend-ci.yml`: CI/CD pipeline for frontend deployment.
    *   `frontend/lib/providers/auth_provider.dart`: Interacts with backend API for authentication.

### Root Level
*   `.github/workflows/`: Contains CI/CD pipeline definitions for both backend and frontend.
*   `README.md`: Provides a general overview of the entire project.
*   `docs/`: Contains project-level documentation, sprint logs, and issue tracking.
