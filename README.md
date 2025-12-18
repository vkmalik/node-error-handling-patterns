# Node Error Handling Patterns

This repository demonstrates **centralized error handling** for Node.js APIs using Express. It focuses on writing clean, maintainable, and production-ready APIs with consistent error responses.

---

## Goals

- Centralize error handling in one middleware
- Separate **operational errors** (expected, e.g., validation) from **programmer errors** (bugs)
- Provide consistent API response shapes
- Make code easier to maintain and extend
- Prepare the project for real-world production patterns

---

## Architecture Overview

The app is structured into clear layers:

- **Routes**: Map endpoints to controllers
- **Controllers**: Handle HTTP and input validation
- **Services**: Contain business logic
- **Repositories**: Data access layer
- **Models**: Domain entities
- **Middlewares**: Async wrapper, error handling
- **Utils**: Shared helpers (custom AppError, response formatting)

Each layer has a single responsibility and depends only on the layer below it.

---

## Project Structure

```
src/
├── app.js
├── server.js
├── routes/
│   └── userRoutes.js
├── controllers/
│   └── userController.js
├── services/
│   └── userService.js
├── repositories/
│   └── userRepository.js
├── models/
│   └── user.js
├── middlewares/
│   ├── asyncHandler.js
│   └── errorHandler.js
└── utils/
    ├── AppError.js
    └── response.js
```

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the server

```bash
npm start
```

The server runs on:

```
http://localhost:3000
```

---

## Available Endpoints

### GET /users

Returns all users.

### POST /users

Creates a new user.

Request body example:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

- Validation errors (missing name/email) return **400**
- Programmer errors return **500** with a generic message

---

## Error Handling Concepts

- **AppError**: Custom error class for operational errors
- **asyncHandler**: Wraps async routes to catch errors
- **errorHandler**: Central middleware that handles all errors consistently
- **Operational vs Programmer Errors**: Operational errors return meaningful messages; programmer errors are logged but return a generic 500 response

---

## Why This Pattern Matters

- Predictable API responses for frontend clients
- Cleaner controller and service code
- Easier to maintain as project grows
- Ready for integration with logging, monitoring, or alerting

---

## Who This Is For

- Backend developers learning scalable Node.js patterns
- Engineers who want to improve API consistency and reliability
- Anyone interested in clean architecture and production-ready patterns

---

## License

MIT
