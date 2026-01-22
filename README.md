# Green API Demo

A clean architecture demo application for working with the Green API (WhatsApp Business API).

## Project Structure

```
green-api-demo/
├── public/              # Frontend (UI)
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── main.js
│       └── ui/
│           └── ResponseView.js
├── src/                 # Backend / Business Logic
│   ├── config/
│   │   └── greenApi.config.js
│   ├── core/
│   │   ├── http/
│   │   │   └── HttpClient.js
│   │   └── errors/
│   │       └── ApiError.js
│   ├── services/
│   │   ├── GreenApiService.js
│   │   └── MessageService.js
│   ├── controllers/
│   │   └── GreenApiController.js
│   └── app.js
├── server.js
└── package.json
```

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Architecture Principles

- **SRP (Single Responsibility Principle)**: Each module has one clear responsibility
- **DIP (Dependency Inversion Principle)**: HTTP abstraction layer for loose coupling
- **Clean Architecture**: Clear separation between UI, business logic, and infrastructure
