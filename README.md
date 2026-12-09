# TaskMate – Student Task Manager (MERN)

A small task manager for students. Add tasks, view them, edit them, delete them, and mark them complete.

## Stack
- MongoDB + Mongoose
- Express.js + Node.js
- React.js + Vite
- CSS

## Requirements
Node.js 18+ and MongoDB Community Server or MongoDB Atlas.

## Setup
1. Extract the ZIP and open the `taskmate-mern` folder in VS Code.
2. Open a terminal in VS Code and run:
   ```bash
   npm install
   npm run install:all
   ```
3. Create `server/.env` based on `server/.env.example`. Set your MongoDB connection:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/taskmate
   CLIENT_ORIGIN=http://localhost:5173
   ```
4. Start MongoDB.
5. Run:
   ```bash
   npm run dev
   ```
6. Open http://localhost:5173

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Edit or complete task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/health` | API/database health |

## Data model
A task contains `title`, `description`, `status` (`Pending` or `Completed`) and timestamps.

## Code0 AI development record
Use the Code0 VS Code extension during development. Complete `CODE0_WORKLOG.md` with your real prompts, suggestions, independent checks and outcomes. Do not claim Code0 activity that you did not perform.

Suggested activities:
1. Ask Code0 to explain the React → Express route → MongoDB request flow; trace it yourself.
2. Ask Code0 to review the task form validation; test empty and valid submissions.
3. Ask Code0 to review CRUD endpoints; verify each HTTP method and response.
4. Ask Code0 to help debug an issue; reproduce it and confirm the fix.
5. Ask Code0 to suggest tests; run the tests and record actual results.

## Testing
Run `npm test` for backend validation tests. Also manually test create, list, update/complete and delete with MongoDB running. Automated unit tests do not replace full database/browser integration tests.

## Known limitations
- No login or user accounts; this is a simple demo app.
- Tasks are shared by anyone who can access the API/database.
- No automated browser end-to-end tests are included.
