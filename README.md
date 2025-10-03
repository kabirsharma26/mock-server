# Mocks Server

A lightweight Express.js server for creating mock API endpoints during development and testing.

## Overview

This project provides a simple TypeScript-based Express server that can be used to mock API endpoints. It's useful for frontend development when backend services are not yet available or for testing purposes.

## Features

- Express.js server running on port 6666
- TypeScript support with strict type checking
- JSON request body parsing
- Easy to extend with custom endpoints

## Prerequisites

- Node.js (latest LTS version recommended)
- Yarn or npm package manager

## Installation

Install dependencies:

```bash
yarn install
```

or

```bash
npm install
```

## Usage

### Development

To build and run the server:

```bash
yarn build
```

or

```bash
npm run build
```

This command will:
1. Compile TypeScript files from `src/` to `dist/`
2. Start the server on port 6666

### Adding Mock Endpoints

Edit `src/index.ts` to add your mock endpoints. Example:

```typescript
app.post("/api/users", (req, res) => {
    res.json({
        id: 1,
        name: "John Doe",
        email: "john@example.com"
    });
});

app.get("/api/products", (req, res) => {
    res.json([
        { id: 1, name: "Product A", price: 99.99 },
        { id: 2, name: "Product B", price: 149.99 }
    ]);
});
```

## Project Structure

```
mocks/
├── src/              # TypeScript source files
│   └── index.ts      # Main server file
├── dist/             # Compiled JavaScript files (generated)
├── package.json      # Project dependencies and scripts
├── tsconfig.json     # TypeScript configuration
└── README.md         # This file
```

## Configuration

The server runs on port 6666 by default. To change this, modify the port number in `src/index.ts:11`.

## TypeScript Configuration

This project uses strict TypeScript settings for better type safety:
- Strict mode enabled
- No unchecked indexed access
- Exact optional property types
- Source maps for debugging

## License

MIT