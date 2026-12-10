# Code0 Development Worklog

**Project:** TaskMate – MERN Student Task Management Application  
**Product:** Code0 by Frigga Cloud  
**Repository:** taskmate-mern  
**AI Provider used:** OpenRouter  
**Purpose:** Explore Code0 features and evaluate their usefulness for understanding and navigating a software codebase.

---

## Activity 1 – Understand the Application

- **Prompt:** Asked Code0 to analyze the TaskMate MERN repository, including its architecture, React components, Express routes, controllers, MongoDB models, API communication, and CRUD workflows.
- **Code0 suggestion:** Generated a structured explanation of the project architecture, important files, frontend-backend communication, and task workflows.
- **What I independently checked:** Compared the reported filenames and folder structure with the actual project in VS Code Explorer.
- **Outcome:** Code0 successfully generated a repository-level explanation without modifying project files.
- **Observation:** This feature can help developers understand unfamiliar codebases faster. AI-generated explanations should be verified against the source code.

---

## Activity 2 – React Task Form Inspection and Testing

- **Status:** Completed.
- **Objective:** Understand and test task creation, validation, editing, and frontend-backend communication.

### Code0 inspection

- **Feature tested:** Code0 Chat using OpenRouter.
- **Prompt:** Asked Code0 to inspect the React task form, identify the component and functions responsible for form display, empty-title validation, task submission, error handling, and editing existing tasks.
- **Code0 output:** Identified `client/src/App.jsx` as the main component responsible for the task form.
- **Important functions identified:**
  - `submit()` – Handles form submission and validation.
  - `editTask()` – Loads an existing task into the form for editing.
  - `resetForm()` – Resets the form state.
- **Other files identified:**
  - `server/src/middleware/validateTask.js` – Backend task validation.
  - `client/src/api.js` – Frontend API communication.
- **What I independently checked:** Compared the identified filenames and inspected the actual TaskMate application in the browser.

### Practical testing

**Test 1 – Empty title validation**

- Left the task title field empty.
- Clicked the Add task button.
- **Actual result:** The application displayed `Please enter a task title.`
- **Status:** PASSED.

**Test 2 – Valid task creation**

- Entered task title: `Complete React assignment`.
- Entered description: `Test TaskMate CRUD functionality`.
- Clicked Add task.
- **Actual result:** The task was successfully created and appeared under My Tasks with Pending status. The total task count increased from 1 to 2.
- **Status:** PASSED.

**Test 3 – Edit existing task**

- Selected the edit icon for the newly created task.
- Changed the title to `Complete React and Node.js assignment`.
- Changed the description to `Testing task update functionality`.
- Saved the changes.
- **Actual result:** The updated title and description appeared in the task list. The total task count remained 2.
- **Status:** PASSED.

**Test 4 – Backend connectivity**

- Started the React frontend and Express backend.
- Resolved a MongoDB Atlas IP access issue by adding the current IP address to Network Access.
- Resolved a port conflict on port 5000 by identifying and stopping the process already using that port.
- Verified the backend health endpoint at `/api/health`.
- **Actual result:** The API returned `success: true`, `api: running`, and `database: connected`.
- **Status:** PASSED.

**Test 5 – Frontend-backend communication**

- Initially encountered a frontend message stating that it could not connect to the backend.
- Identified that the backend CORS configuration allowed port 5173, while the frontend was running on port 5174.
- Updated the CORS configuration to allow both frontend ports.
- Restarted the backend and refreshed the frontend.
- **Actual result:** The TaskMate application successfully loaded tasks from the backend without displaying the connection error.
- **Status:** PASSED.

### Overall outcome

Successfully tested empty-title validation, task creation, task editing, and backend connectivity.

**Observation:** Code0 helped identify the relevant React and backend files and explain the task form workflow. Independent browser testing helped verify that the main task operations worked correctly.

**Limitation:** The frontend tests do not independently verify every possible API error-handling scenario.

---

## Activity 3 – Express CRUD APIs

- **Status:** Completed.
- **Objective:** Understand and independently test GET, POST, PUT, and DELETE REST API operations in the TaskMate backend.

### Code0 source-code inspection

- **Feature tested:** Code0 Chat using OpenRouter.
- **Files analyzed:**
  - `server/src/routes/taskRoutes.js`
  - `server/src/controllers/taskController.js`
  - `server/src/models/Task.js`
  - `server/src/middleware/validateTask.js`
- **Code0 output:** Explained the API routes, controller functions, request bodies, parameters, validation rules, and HTTP status codes.
- **What I independently checked:** Compared the reported files and API structure with the actual project.

### Independent CRUD API testing

**Testing tool:** Thunder Client extension in VS Code  
**Backend URL:** `http://localhost:5000`  
**Database:** MongoDB

**Test 1 – GET: Retrieve all tasks**

- **Method:** GET
- **Endpoint:** `/api/tasks`
- Opened the endpoint in the browser.
- **Actual result:** Received `success: true` and a data array containing the existing task records.
- Verified task titles, descriptions, IDs, and statuses.
- **HTTP status:** 200 OK.
- **Status:** PASSED.

**Test 2 – POST: Create a new task**

- **Method:** POST
- **Endpoint:** `/api/tasks`
- Used Thunder Client and selected Body → JSON.
- Sent the following request:

```json
{
  "title": "Test POST API",
  "description": "Testing task creation through Express API"
}
```

- **Actual result:** A new task was successfully created. The response returned `success: true`, the task details, a generated MongoDB ID, and the default Pending status.
- **HTTP status:** 201 Created.
- **Status:** PASSED.

**Test 3 – PUT: Update an existing task**

- **Method:** PUT
- **Endpoint:** `/api/tasks/:id`
- Used the ID returned by the POST request.
- Sent the following request:

```json
{
  "title": "Updated Test POST API",
  "description": "Testing PUT API update functionality",
  "status": "Completed"
}
```

- **Actual result:** The task title and description were updated, and its status changed from Pending to Completed.
- **HTTP status:** 200 OK.
- **Status:** PASSED.

**Test 4 – DELETE: Delete a task**

- **Method:** DELETE
- **Endpoint:** `/api/tasks/:id`
- Used the same temporary test task ID created during the POST test.
- **Actual result:** The API returned `success: true` and the message `Task deleted`.
- **HTTP status:** 200 OK.
- **Status:** PASSED.
- **Note:** Deleted only the temporary test task. Existing project tasks were preserved.

### CRUD testing summary

| API operation | Method | HTTP response | Result |
|---|---|---|---|
| Retrieve tasks | GET | 200 OK | PASSED |
| Create task | POST | 201 Created | PASSED |
| Update task | PUT | 200 OK | PASSED |
| Delete task | DELETE | 200 OK | PASSED |

### Overall outcome

Successfully inspected and independently tested all four CRUD API operations using Thunder Client. Verified that task records could be retrieved, created, updated, and deleted through the Express backend.

**Observation:** Code0 helped explain the API structure, while Thunder Client allowed independent verification of the actual backend behavior.

**Additional verification:** Completed backend validation and error-handling tests, documented in Activity 5.

---

## Activity 4 – Debugging

- **Status:** Partially explored; dedicated Code0 debugging investigation not yet completed.
- **Observed application issues:**
  1. MongoDB Atlas initially rejected the backend connection because the current IP address was not added to Network Access.
  2. Port 5000 was already occupied by another process, resulting in an `EADDRINUSE` error.
  3. Frontend-backend communication initially failed because the CORS configuration allowed port 5173 while the frontend was running on port 5174.
- **Actions taken:** Added the current IP address in MongoDB Atlas, stopped the conflicting process, and updated the backend CORS configuration.
- **Outcome:** The backend connected to MongoDB, started successfully on port 5000, and the frontend could retrieve task data.
- **Observation:** These issues revealed the importance of clear environment diagnostics, port-conflict detection, and frontend-backend configuration checks.
- **Limitation:** A separate Code0-assisted debugging investigation and verification of its recommendations are still pending.

---

## Activity 5 – Testing

- **Status:** Completed for the tests listed below.
- **Testing tools:** Browser and Thunder Client extension in VS Code.
- **Backend:** Express.js.
- **Database:** MongoDB.
- **Objective:** Verify frontend functionality, REST API operations, backend validation, and error handling.

### A. Frontend testing

**Test 1 – Empty-title validation**

- Left the task title field empty.
- Clicked Add task.
- **Actual result:** Displayed `Please enter a task title.`
- **Status:** PASSED.

**Test 2 – Task creation**

- Created a task titled `Complete React assignment`.
- **Actual result:** The task appeared in the task list with Pending status.
- **Status:** PASSED.

**Test 3 – Task editing**

- Updated the title and description of an existing task.
- **Actual result:** Updated details appeared in the application.
- **Status:** PASSED.

**Test 4 – Backend connectivity**

- Checked `/api/health`.
- **Actual result:** Backend and database connection were confirmed.
- **Status:** PASSED.

**Test 5 – Frontend-backend communication**

- Corrected the CORS port configuration.
- **Actual result:** Frontend successfully retrieved task data from the backend.
- **Status:** PASSED.

### B. CRUD API testing

**Test 6 – GET: Retrieve tasks**

- **Method:** GET
- **Endpoint:** `/api/tasks`
- **Actual result:** Successfully retrieved existing task records.
- **HTTP status:** 200 OK.
- **Status:** PASSED.

**Test 7 – POST: Create task**

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Actual result:** Successfully created a temporary test task.
- **HTTP status:** 201 Created.
- **Status:** PASSED.

**Test 8 – PUT: Update task**

- **Method:** PUT
- **Endpoint:** `/api/tasks/:id`
- **Actual result:** Successfully updated the temporary task's title, description, and status.
- **HTTP status:** 200 OK.
- **Status:** PASSED.

**Test 9 – DELETE: Delete task**

- **Method:** DELETE
- **Endpoint:** `/api/tasks/:id`
- **Actual result:** Successfully deleted the temporary test task.
- **HTTP status:** 200 OK.
- **Status:** PASSED.
- **Note:** Existing project tasks were preserved.

### C. Backend validation and error-handling tests

**Test 10 – Empty task title through API**

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Request body:**

```json
{
  "title": "",
  "description": "Testing empty title validation"
}
```

- **Actual result:** Backend rejected the request.
- **HTTP status:** 400 Bad Request.
- **Error message:** `Task title is required`.
- **Status:** PASSED.

**Test 11 – Invalid task status**

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Request body:**

```json
{
  "title": "Invalid Status Test",
  "description": "Testing invalid task status",
  "status": "InProgress"
}
```

- **Actual result:** Backend rejected the unsupported status value.
- **HTTP status:** 400 Bad Request.
- **Error message:** `Status must be Pending or Completed`.
- **Status:** PASSED.

**Test 12 – Invalid MongoDB task ID**

- **Method:** PUT
- **Endpoint:** `/api/tasks/12345`
- **Request body:**

```json
{
  "title": "Invalid ID Test",
  "description": "Testing invalid MongoDB ID"
}
```

- **Actual result:** Backend rejected the invalid ID format.
- **HTTP status:** 400 Bad Request.
- **Error message:** `Invalid task ID`.
- **Status:** PASSED.

**Test 13 – Nonexistent task ID**

- **Method:** PUT
- **Endpoint:** `/api/tasks/507f1f77bcf86cd799439011`
- **Request body:**

```json
{
  "title": "Non Existing Task",
  "description": "Testing task not found response"
}
```

- **Actual result:** Backend returned a task-not-found response because the valid-format ID did not identify an existing task.
- **HTTP status:** 404 Not Found.
- **Error message:** `Task not found`.
- **Status:** PASSED.

### D. Testing summary

| Test category | Tests completed | Result |
|---|---:|---|
| Frontend functionality and connectivity | 5 | PASSED |
| CRUD API operations | 4 | PASSED |
| Backend validation and error handling | 4 | PASSED |
| **Total** | **13** | **PASSED** |

### Overall testing outcome

Successfully completed 13 documented tests covering frontend task functionality, backend connectivity, all four REST API CRUD operations, and four backend validation/error-handling scenarios.

Thunder Client was used to independently verify the API responses and HTTP status codes.

The tests confirmed that the backend:
- Retrieves task records.
- Creates new tasks.
- Updates existing tasks.
- Deletes the specified temporary test task.
- Rejects requests with empty task titles.
- Rejects unsupported task statuses.
- Rejects invalid MongoDB ID formats.
- Returns a not-found response for a task that does not exist.

**Observation:** Independent testing helped verify actual application and backend behavior rather than relying only on AI-generated explanations.

**Limitation:** These results cover the scenarios listed above and do not establish that every possible application behavior or edge case has been tested.

---

## Additional Activity 1 – Git Tree Exploration

- **Feature tested:** Code0 Git Tree.
- **Action:** Opened the Git Tree view to inspect the TaskMate repository's Git history and branches.
- **Code0 output:** Displayed local and remote branches, commit history, commit graph, change status, stashes, and Git operations.
- **What I independently checked:** Compared the displayed branch names and commit messages with the repository information.
- **Outcome:** Git Tree successfully provided a visual overview of repository history and branch information.
- **Observation:** This feature can help developers understand recent project changes and navigate commits.

---

## Additional Activity 2 – AI-Powered Repository Analysis

- **Feature tested:** Code0 Chat using OpenRouter.
- **Prompt:** Asked Code0 to analyze the TaskMate MERN repository, including architecture, React components, Express routes, controllers, MongoDB models, API communication, and CRUD workflows.
- **Code0 output:** Generated a structured explanation of the project architecture, important files, frontend-backend communication, and task workflows.
- **What I independently checked:** Compared the reported filenames and folder structure with the actual files in VS Code Explorer.
- **Outcome:** Code0 successfully generated a repository-level explanation without modifying project files.
- **Observation:** This feature can help developers understand unfamiliar codebases faster, but AI-generated explanations should be verified against source code.

---

## Additional Activity 3 – Module-Level Dependency Graph

- **Feature tested:** Code0 Graph – Modules view.
- **Action:** Opened the Graph feature and inspected the module-level visualization.
- **Code0 output:** Displayed module nodes including src, controllers, routes, middleware, models, and other folders, with directional dependency connections.
- **What I independently checked:** Compared the displayed module names with the actual backend folder structure in VS Code Explorer.
- **Outcome:** Code0 successfully visualized module relationships.
- **Observation:** Module-level visualization helps developers understand high-level application architecture and dependencies.

---

## Additional Activity 4 – File-Level Dependency Graph

- **Feature tested:** Code0 Graph – Files view.
- **Action:** Switched from Modules to Files to inspect individual file dependencies.
- **Code0 output:** Displayed frontend and backend files as graph nodes with directional dependency connections.
- **What I independently checked:** Compared visible filenames with the actual files in the client and server directories.
- **Outcome:** Code0 successfully visualized file-level relationships, helping developers navigate connections between important application files.
- **Observation:** File-level graphs provide more detailed navigation than module-level graphs. Showing imports, dependents, and related API flows could make this feature even more useful.

---

## Product Experience – Initial Observations

### What worked well

1. Git Tree provided a visual Git history and branch overview.
2. Code0 Chat generated a structured explanation of the project architecture.
3. OpenRouter provided an alternative AI provider when the Copilot integration failed.
4. Graph Modules visualized high-level module relationships.
5. Graph Files displayed individual file relationships.
6. Code0 helped identify relevant files and functions for understanding the React task form.
7. The application exploration allowed me to compare AI-generated explanations with actual browser behavior.
8. Thunder Client enabled independent testing of the TaskMate REST APIs.

### Friction points

1. GitHub Copilot CLI detection initially failed even though the CLI was installed.
2. The Copilot integration showed an SDK protocol mismatch.
3. Switching to OpenRouter required an additional sign-in step.
4. AI-generated repository explanations still require independent verification.
5. More detailed file dependency information could improve developer navigation.
6. The application initially experienced a MongoDB Atlas IP access issue.
7. A port conflict prevented the backend from starting until the existing process was stopped.
8. The CORS configuration did not initially match the frontend's actual development port.

### Initial Product Improvement Opportunities

1. Improve automatic AI provider and CLI detection.
2. Add an interactive agent compatibility checker.
3. Provide guided troubleshooting for provider connection errors.
4. Allow users to click graph nodes to inspect file details.
5. Show imports and dependent files for each selected file.
6. Provide frontend-to-backend API flow visualization.
7. Add interactive onboarding for unfamiliar repositories.
8. Provide change impact analysis.
9. Recommend relevant tests after code changes.
10. Generate documentation from repository structure and code relationships.
11. Add automatic detection of frontend and backend port conflicts.
12. Provide environment configuration diagnostics for database connectivity and CORS issues.

---

## Overall Reflection

Code0 provided useful capabilities for exploring the TaskMate MERN repository. Git Tree helped me inspect version history, Chat helped explain the project architecture and task form workflow, and Graph provided module-level and file-level dependency visualizations.

The practical testing process helped me understand how the React frontend communicates with the Express backend and MongoDB database. I verified empty-title validation, task creation, task editing, backend connectivity, and all four REST API operations using Thunder Client.

I also completed backend validation and error-handling tests for empty task titles, invalid task statuses, invalid MongoDB IDs, and nonexistent tasks. The backend returned the expected error responses in all four scenarios.

The CRUD API tests confirmed that the backend could retrieve, create, update, and delete task records successfully. The temporary test task was deleted after testing, preserving the original project tasks.

The exploration also revealed integration and configuration problems, including the GitHub Copilot SDK protocol mismatch, MongoDB Atlas IP access restrictions, a port conflict, and a CORS configuration mismatch. I resolved the application connectivity issues and used OpenRouter as an alternative AI provider.

These observations and practical testing results will help me identify developer problems, evaluate product opportunities, prioritize improvements, and prepare three feature proposals and a detailed Product Requirements Document (PRD) for the Frigga Cloud Product Management Intern challenge.

**Note:** Activity 4 remains partially explored because a dedicated Code0-assisted debugging investigation has not yet been completed. Other future tests and product claims will be marked complete only after actual verification.

# Feature Proposal 1 – AI Setup Doctor

## 1. Problem Statement

Developers may face difficulties configuring AI providers and coding agents in Code0. Provider detection failures, SDK compatibility errors, and environment configuration problems can interrupt their workflow.

During my Code0 exploration, I experienced a GitHub Copilot CLI detection issue and an SDK protocol version mismatch. I switched to OpenRouter as an alternative.

## 2. Proposed Solution

AI Setup Doctor is a guided diagnostic feature that detects configuration and compatibility problems and recommends appropriate solutions.

## 3. Target Users

- Software developers
- AI coding agent users
- Developers setting up new repositories
- Beginners using AI development tools

## 4. Main Features

1. Automatic AI provider detection.
2. CLI installation verification.
3. SDK compatibility checking.
4. Clear error explanations.
5. Step-by-step troubleshooting recommendations.
6. Environment configuration checks.
7. Recheck configuration after applying a fix.

## 5. Expected Benefits

- Reduce setup difficulties.
- Help developers resolve provider errors faster.
- Improve the onboarding experience.
- Reduce interruptions during development.

## 6. Success Metrics

- Provider setup success rate.
- Time required to resolve configuration errors.
- Reduction in repeated setup failures.
- Percentage of users completing setup without external assistance.

## 7. Risks and Limitations

- Some errors may originate from external provider services.
- Automatic fixes could modify user configuration unexpectedly.
- Diagnostic recommendations must be verified before applying changes.

## 8. Priority

High – because AI provider setup is an important part of using Code0 effectively.

# Feature Proposal 2 – Smart Code Dependency Explorer

## 1. Problem Statement

Developers working with unfamiliar or large codebases may find it difficult to understand how individual files, modules, APIs, and components are connected.

During my Code0 exploration, I used the Modules and Files graph views. They helped me understand the project structure, but more detailed dependency information could improve navigation and code understanding.

## 2. Proposed Solution

Smart Code Dependency Explorer is an interactive visualization feature that explains relationships between files, modules, functions, and API endpoints.

## 3. Target Users

- Software developers
- New team members
- Developers working with unfamiliar repositories
- Engineering teams maintaining large applications

## 4. Main Features

1. Interactive file dependency graph.
2. Display imports and dependent files.
3. Show frontend-to-backend API connections.
4. Explain relationships when a graph node is selected.
5. Highlight affected files before a code change.
6. Search and filter dependencies.
7. Identify potentially unused or disconnected modules.

## 5. Expected Benefits

- Faster codebase understanding.
- Easier navigation between related files.
- Better understanding of application architecture.
- Reduced time spent tracing dependencies.
- Improved confidence when modifying existing code.

## 6. Success Metrics

- Time required to locate related files.
- Number of dependency relationships successfully explored.
- Reduction in navigation steps.
- User satisfaction with dependency visualization.

## 7. Risks and Limitations

- Dynamic imports and runtime dependencies may be difficult to identify.
- Large repositories may create complex graphs.
- Dependency information must be refreshed when code changes.

## 8. Priority

High – because understanding code relationships is essential when working with unfamiliar repositories.

# Feature Proposal 3 – AI Test Recommendation Engine

## 1. Problem Statement

Developers may not know which test cases should be executed after making code changes. Manually identifying relevant test scenarios can take time and may result in important validation or error-handling cases being missed.

During my TaskMate project testing, I independently tested CRUD operations and backend validation using Thunder Client. This demonstrated the importance of testing both successful requests and invalid inputs.

## 2. Proposed Solution

AI Test Recommendation Engine analyzes code changes and recommends relevant test cases based on affected files, functions, API endpoints, and dependencies.

## 3. Target Users

- Software developers
- Backend developers
- Frontend developers
- QA engineers
- Development teams using AI coding agents

## 4. Main Features

1. Detect modified files and functions.
2. Identify affected API endpoints.
3. Recommend relevant test cases.
4. Generate positive and negative test scenarios.
5. Suggest edge cases and validation tests.
6. Explain why each test is recommended.
7. Allow developers to review recommendations before execution.

## 5. Expected Benefits

- Improve test coverage.
- Reduce manual test planning.
- Identify potential bugs earlier.
- Help developers avoid missing important edge cases.
- Improve development productivity.

## 6. Success Metrics

- Percentage of recommended tests accepted by developers.
- Number of relevant test cases generated.
- Defects identified through recommended tests.
- Time saved in test planning.
- Reduction in missed regression scenarios.

## 7. Risks and Limitations

- AI-generated test cases may contain incorrect assumptions.
- Some tests may require external services or database setup.
- Recommendations should be reviewed before execution.
- Generated tests must match the project's actual framework and configuration.

## 8. Priority

High – because testing is essential for maintaining software quality and preventing regressions.

# Feature Prioritization and Selection

## Selected Feature: AI Setup Doctor

After evaluating the three proposed features, I selected AI Setup Doctor as the strongest candidate for the detailed Product Requirements Document.

### Reasons for Selection

1. I personally experienced AI provider detection and compatibility issues during Code0 setup.
2. The problem directly affects developers trying to use AI coding agents.
3. The feature can provide practical diagnostics and guided troubleshooting.
4. An initial version can focus on provider detection, CLI verification, and compatibility checks.
5. Its effectiveness can be measured through setup success rate and time taken to resolve configuration errors.

### Proposed MVP Scope

The first version will focus on:

- Detecting configured AI providers.
- Checking whether the required CLI is installed.
- Identifying SDK compatibility problems.
- Displaying understandable error explanations.
- Providing step-by-step troubleshooting guidance.
- Allowing users to rerun diagnostics after applying a fix.

