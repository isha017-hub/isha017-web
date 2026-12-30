# Student Management System (MERN)
Add, view, search, edit and delete student records, with a dashboard, form validation and a mobile-friendly layout.

**Stack:** MongoDB, Express, React (Vite), Node.js, CSS.

## Folders
- `backend/`: `server.js` (API and database connection), `Student.js` (data rules)
- `frontend/src/`: `App.jsx` (screens), `StudentForm.jsx` (form), `api.js` (server calls), `style.css`

## Run locally
You need Node.js 20 or newer, and MongoDB Community Server running.

Terminal 1:

    cd backend
    npm install
    cp .env.example .env      (Windows: copy .env.example .env)
    npm start

Terminal 2:

    cd frontend
    npm install
    cp .env.example .env      (Windows: copy .env.example .env)
    npm run dev

Open http://localhost:5173

## API
| Method | Path | Use |
|---|---|---|
| GET | /api/health | Server and database status |
| GET | /api/students?q=text | List or search by name / roll number |
| POST | /api/students | Add |
| PUT | /api/students/:id | Update |
| DELETE | /api/students/:id | Delete |

Note: there is no login, so anyone who can open the app can change records.
