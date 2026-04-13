# Movie Reviews Client

A React + TypeScript web application for movie reviews.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

3. Update `VITE_API_URL` in `.env.local` with your backend API URL

4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

- `src/components` - Reusable React components
- `src/pages` - Page components
- `src/types` - TypeScript type definitions
- `src/services` - API client and services

## Linting

This project already includes its ESLint configuration in the root `eslint.config.js` file.
