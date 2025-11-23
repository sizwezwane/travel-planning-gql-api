# Travel Planning GraphQL API

A scalable and maintainable GraphQL API for a travel planning application, built with Node.js, Apollo Server, and TypeScript.

## Overview

This API provides travel-related data including:
1.  **City Search**: Dynamic city suggestions based on user input.
2.  **Weather Forecasts**: Current weather data for selected cities.
3.  **Activity Recommendations**: Ranked activities (Skiing, Surfing, Sightseeing) based on weather conditions.

It leverages the [Open-Meteo API](https://open-meteo.com/) for real-time weather and geolocation data.

## Architecture & Technical Choices

### Tech Stack
-   **Runtime**: Node.js
-   **Language**: TypeScript for type safety and developer experience.
-   **GraphQL Server**: Apollo Server v4 (Standalone) for a robust and standard-compliant GraphQL implementation.
-   **Data Fetching**: `@apollo/datasource-rest` for efficient REST API integration with built-in caching and deduplication.
-   **Testing**: Jest for unit testing business logic.

### Design Patterns
-   **Schema-First Design**: The API contract is defined in `typeDefs.ts`, ensuring a clear agreement on data structure before implementation.
-   **Separation of Concerns**:
    -   `schema/`: Defines the GraphQL type system.
    -   `resolvers/`: Handles the mapping of GraphQL operations to data.
    -   `datasources/`: Encapsulates external API interactions (OpenMeteo).
    -   `services/`: Contains pure business logic (e.g., ranking activities) independent of the transport layer.
    -   `types/`: Shared TypeScript interfaces to ensure consistency across the app.

## Getting Started

### Prerequisites
-   Node.js (v18+)
-   npm

### Installation
```bash
npm install
```

### Running the Server
```bash
# Development mode
npm run dev

# Production build and start
npm run build
npm start
```
The server will start at `http://localhost:4000/`.

### Running Tests
```bash
npm test
```

## Omissions & Trade-offs

-   **Caching**: While `RESTDataSource` provides in-memory caching for deduplication during a request, a production-grade Redis cache was omitted for simplicity.
-   **Error Handling**: Basic error handling is in place. In a production environment, I would implement more granular error codes and a centralized error reporting service.
-   **Rate Limiting**: Not implemented for this scope, but essential for a public-facing API.
-   **CI/CD**: No automated pipeline was set up, but would be standard for a real project.

## Future Improvements

-   **Integration Tests**: Add integration tests using `supertest` to verify the full request-response cycle.
-   **Expanded Weather Data**: Include multi-day forecasts, not just current weather.
-   **User Personalization**: Add user accounts to save favorite cities or preferred activity types.
-   **Dockerization**: Containerize the application for consistent deployment across environments.

## AI Usage

AI tools were used to:
-   Scaffold the initial project structure and configuration files (TypeScript, Jest).
-   Generate the boilerplate code for the `OpenMeteoAPI` data source.
-   Assist in writing unit tests for the `ActivityService` to ensure edge cases were covered.
-   **Judgment**: I reviewed all AI-generated code to ensure it adhered to the project's strict typing requirements and architectural patterns, particularly correcting `any` types to proper interfaces.