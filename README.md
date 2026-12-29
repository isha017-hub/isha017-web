# Experiment 12 — Student Management System (React + Express + MongoDB)
## Run locally
1. Start MongoDB.
2. Backend: `cd server`, copy `.env.example` to `.env`, run `npm install`, then `npm start`.
3. Frontend: in another terminal, `cd client`, run `npm install`, then `npm start`.
4. Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

The frontend supports adding, listing, editing, and deleting students through the Express API.

## Docker
The server folder has a Dockerfile and compose file is at this project root. Run `docker compose up --build`.
