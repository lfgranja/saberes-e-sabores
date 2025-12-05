# Integration Architecture

This document describes the integration points and communication mechanisms between the different parts of the application.

## Project Overview

The project consists of two main parts:
*   **Backend:** A NestJS/TypeScript application providing API services.
*   **Frontend:** A Flutter/Dart mobile application consuming the backend APIs.

## Integration Points

### 1. Frontend to Backend API (Authentication)

*   **From:** Frontend (Flutter/Dart)
*   **To:** Backend (NestJS/TypeScript)
*   **Type:** REST API
*   **Details:**
    *   The Frontend's `auth_provider.dart` makes HTTP requests to the Backend's authentication endpoints defined in `auth.controller.ts`.
    *   Authentication flow involves sending user credentials from the frontend to the backend, which then returns JWT tokens for subsequent authenticated requests.
    *   Data flow: User credentials (Frontend) -> Backend API -> JWT Token (Backend) -> Frontend.

## Data Flow

*   User authentication data flows from the Frontend to the Backend.
*   Authentication tokens (JWT) flow from the Backend to the Frontend.
*   (Further data flows will be documented as more API interactions are identified in a deeper scan.)

## Shared Dependencies

Currently, no explicit shared code repositories or libraries are identified for cross-part communication beyond standard API calls.
