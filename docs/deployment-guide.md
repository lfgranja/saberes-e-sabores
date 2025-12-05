# Deployment Guide

This guide outlines the deployment configurations and CI/CD pipelines for both the backend and frontend applications.

## Backend Deployment

*   **CI/CD Platform:** GitHub Actions
*   **Triggers:** `push` to `main` or `develop` branches, `pull_request` to `main` branch.
*   **Environment:** `ubuntu-latest`
*   **CI/CD File:** `.github/workflows/backend-ci.yml`
*   **Summary of Steps:** Checkout code, Setup Node.js, Install dependencies, Run lint, Run tests.

## Frontend Deployment

*   **CI/CD Platform:** GitHub Actions
*   **Triggers:** `push` to `main` or `develop` branches, `pull_request` to `main` branch.
*   **Environment:** `ubuntu-latest`
*   **CI/CD File:** `.github/workflows/frontend-ci.yml`
*   **Summary of Steps:** Checkout code, Setup Flutter, Install dependencies, Run tests, Build for web, Build for Android.
