# Assignment 05 — Student Records REST API with MongoDB
## Setup
1. Start MongoDB locally or create an Atlas database.
2. Copy `.env.example` to `.env` and set `MONGO_URI`.
3. Run `npm install` and `npm start`.
4. API base URL: `http://localhost:5000/students`.

## Routes
- `POST /students` — create student (201)
- `GET /students` — list students; optional `?minAge=20`
- `GET /students/:id` — fetch by MongoDB ID
- `PUT /students/:id` — update using `$set`
- `DELETE /students/:id` — delete student

Student fields: name (required), email (required and unique), age (required, minimum 18), course (required), enrollmentDate (default current date).
