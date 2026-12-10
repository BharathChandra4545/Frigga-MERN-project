# Code0 – Practical Usage Examples

**Product:** Code0  
**Repository:** TaskMate – Student Task Management System  
**Technology:** MERN Stack

This document describes five practical activities performed during my exploration of Code0. It separates Code0's AI-generated analysis from the results I independently verified.

---

## Example 1: Repository Architecture Analysis

**Code0 area used:** Chat

**What I tried:**
I asked Code0 to analyze the TaskMate repository and explain its overall architecture, frontend, backend, database, API routes, and main application files.

**What Code0 helped me understand:**
- The project uses the MERN stack.
- The frontend is built with React and Vite.
- The backend uses Node.js and Express.
- MongoDB is used for data storage.
- The application exposes REST API endpoints for task operations.
- Important files include `App.jsx`, `api.js`, `app.js`, `server.js`, `taskRoutes.js`, and `taskController.js`.

**Independent verification:**
I compared the filenames and folder structure shown in the analysis with the actual repository in VS Code.

**Outcome:**
The analysis provided a useful starting point for understanding an unfamiliar codebase. Individual technical claims still require source inspection before being treated as verified.

---

## Example 2: React Task Form Inspection

**Code0 area used:** Chat

**What I tried:**
I asked Code0 to explain the React task form, submission logic, empty-title validation, editing an existing task, and error handling.

**What Code0 helped me understand:**
- The task form is managed in `client/src/App.jsx`.
- The submission logic handles creating and updating tasks.
- The frontend API helper is in `client/src/api.js`.
- Backend validation is handled by `validateTask.js`.
- Editing and resetting tasks are handled through separate functions.

**Independent verification:**
I ran the application and tested the following scenarios:

1. Submitted the form with an empty title.
2. Created a task successfully.
3. Edited an existing task and saved the changes.

The empty-title validation message appeared, task creation worked, and editing updated the task successfully.

**Outcome:**
Code0 helped identify the relevant code areas, and browser testing confirmed the main form behaviours.

---

## Example 3: Express CRUD API Analysis

**Code0 area used:** Chat

**What I tried:**
I asked Code0 to explain the backend CRUD API structure, including routes, controllers, models, and validation.

**What Code0 helped me understand:**
- `taskRoutes.js` defines the task API routes.
- `taskController.js` contains the task operations.
- `Task.js` defines the Mongoose task model.
- `validateTask.js` validates incoming task data.
- The API supports GET, POST, PUT, and DELETE operations.

**Independent verification:**
I used Thunder Client and the browser to test the actual API endpoints.

| Operation | Method | Result |
|---|---|---|
| Retrieve tasks | GET | 200 OK |
| Create task | POST | 201 Created |
| Update task | PUT | 200 OK |
| Delete task | DELETE | 200 OK |

I also confirmed that the temporary test task was deleted successfully.

**Outcome:**
Code0 helped me understand the backend API structure, while independent API testing confirmed that all four CRUD operations worked.
### Screenshot Evidence – Express CRUD API Analysis

The following screenshots capture Code0's analysis of the TaskMate Express CRUD APIs and validation logic.

**1. GET API – Retrieve Tasks**

![GET API Analysis](evidence/Screenshot%202026-12-10%20194242.png)

**2. POST API – Create Task**

![POST API Analysis](evidence/Screenshot%202026-12-10%20194248.png)

**3. PUT API – Update Task**

![PUT API Analysis](evidence/Screenshot%202026-12-10%20194253.png)

**4. DELETE API – Delete Task**

![DELETE API Analysis](evidence/Screenshot%202026-12-10%20194258.png)

**5. Task Validation Logic**

![Validation Analysis](evidence/Screenshot%202026-12-10%20194304.png)

**6. HTTP Status Codes Summary**

![HTTP Status Summary](evidence/Screenshot%202026-12-10%20194312.png)

---

## Example 4: Module Dependency Graph

**Code0 area used:** Graph – Modules

**What I tried:**
I explored the Modules graph to understand how the repository was organized into modules and folders.

**What Code0 helped me understand:**
- The backend contains separate areas for controllers, routes, middleware, models, and configuration.
- The graph provides a visual representation of module relationships.
- It offers another way to explore a codebase beyond manually browsing folders.

**Independent verification:**
I compared the module and folder names shown in Code0 with the actual backend directory structure in VS Code.

**Outcome:**
The Modules graph provided a visual overview of the project organization. I verified the displayed folder names, but did not independently validate every dependency connection.

---

## Example 5: File Dependency Graph

**Code0 area used:** Graph – Files

**What I tried:**
I explored the Files graph to inspect individual source files and their displayed relationships.

**What Code0 helped me understand:**
The graph displayed files such as:
- `server.js`
- `app.js`
- `taskRoutes.js`
- `taskController.js`
- `validateTask.js`
- `Task.js`
- `db.js`
- `App.jsx`
- `api.js`

**Independent verification:**
I compared the displayed filenames with the actual files in the TaskMate repository.

**Outcome:**
The Files graph made it easier to explore individual files visually. I verified the filenames but did not independently test every graph connection or node interaction.

---

## Overall Learning

Through these activities, I explored Code0's Chat, Git Tree, Modules graph, and Files graph.

The experience helped me understand how Code0 can support repository exploration, code understanding, and developer workflows.

I also learned that AI-generated explanations should be checked against actual source code and application behaviour before relying on them.

The practical exploration highlighted opportunities to improve AI provider setup, code dependency visualization, and automated test recommendations. 