# FinEdge - Personal Finance & Expense Tracker API

## Overview

A RESTful API built with Node.js and Express for personal finance tracking. Users can manage accounts, add income/expense transactions, and view summaries.

## Features

- User registration
- CRUD operations for transactions
- Income-expense summary
- Modular architecture with MVC pattern
- JSON file-based persistence
- Middleware for logging, validation, and error handling

## Installation

1. Clone the repository
2. Run `npm install`
3. Start the server: `npm start` or `npm run dev` for development

## API Endpoints

- POST /user - Register user
- GET /user - Get all users
- POST /users - Register user
- GET /users - Get all users
- POST /transactions - Add transaction
- GET /transactions - Get all transactions
- GET /transactions/:id - Get transaction by ID
- PATCH /transactions/:id - Update transaction
- DELETE /transactions/:id - Delete transaction
- GET /summary - Get financial summary
- GET /health - Health check

## Project Structure

```
src/
├── app.js
├── routes/
│   ├── userRoutes.js
│   └── transactionRoutes.js
├── controllers/
│   ├── userController.js
│   └── transactionController.js
├── services/
│   ├── userService.js
│   └── transactionService.js
├── models/
│   ├── userModel.js
│   └── transactionModel.js
├── middleware/
│   ├── errorHandler.js
│   ├── logger.js
│   └── validator.js
├── utils/
│   ├── analytics.js
│   └── aiHelper.js
└── data/
├── users.json
└── transactions.json
```

## Testing

Run `npm test` (add tests as needed)

## Submission

Includes Postman collection for API testing.