# Vibe Coding Backend

Backend service built with **Bun**, **ElysiaJS**, **Drizzle ORM**, and **MySQL**.

## Prerequisites

- [Bun](https://bun.sh/) v1.x+
- MySQL server

## Setup

1. Install dependencies:
   ```bash
   bun install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` and `PORT` in `.env` as needed.

3. Push or migrate database schema:
   ```bash
   bun run db:generate
   bun run db:migrate
   ```
   Or for rapid local development:
   ```bash
   bun run db:push
   ```

## Running the Server

- Development (watch mode):
  ```bash
  bun run dev
  ```
- Production:
  ```bash
  bun run start
  ```

## Endpoints

- `GET /` — Basic service status
- `GET /health` — Server and MySQL database connectivity check

## Project Structure

- `src/index.ts` — ElysiaJS server entry point & global error handling
- `src/config/env.ts` — Environment configuration
- `src/db/index.ts` — MySQL pool & Drizzle instance
- `src/db/schema.ts` — Drizzle table definitions
- `src/routes/` — Modular route handlers
- `drizzle.config.ts` — Drizzle Kit configuration
